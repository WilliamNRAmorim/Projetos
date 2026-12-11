# Plano de migração do GMS — sair do Power Platform

> Escopo confirmado pelo William em 11/12/2026: **tirar tudo do Power Platform** (Canvas + SharePoint + Power Automate),
> não só trocar a lista por banco. Linguagem escolhida: **C# / .NET** (ASP.NET Core + Blazor + EF Core + SQL).
> Power BI/DAX e os scripts Python **não** são reescritos — ver §7.
> Este é um documento de planejamento (Fase 0). Nada é construído sem o "sim" do William a cada fase.

---

## 1. O que existe hoje (as-is)

O GMS hoje é um MES colado pela plataforma: **Power Fx na tela + SharePoint List como banco + Power Automate como
job + DAX no Power BI**. A regra de negócio mora no `App.Formulas` (v3.0.22, ~110 KB) e dentro de cada tela — é
exatamente o que não dá para testar hoje.

| Camada | Hoje | Tamanho/quantidade |
|---|---|---|
| Telas | ~30 telas Canvas publicadas (`Telas/*.txt`) | 8 etapas da célula + Montagem + 2 painéis de TV + gestão. Maiores: PainelCelula (360 KB), Trançagem (231 KB), Mandril, Tubo, Finalização, ExtrusoraMandril |
| Regra de negócio | `App.Formulas` (fx_Turno, fx_InicioTurnoMin, fx_GradeHoraHora, fx_TipoTempo, fx_TempoMinPc, fx_KanbanMandril…) + fórmulas por tela | ~22 versões consolidadas; turno, parada×tempo excedido, setup |
| Dados | SharePoint Lists | ficha_producao (central), Eventos_Producao, Mangueira/MangueiraNome (mestre), Refugo, Controle_Catenaria, Turnos, Setores, Plano_OPs, Tempos/Tempos_Montagem, Packing_Pallets, Lances_Excluidos, AMDM02_Folha, lista_carreteis, GMS_MetaMensal, GMS_PlanoMangueira, GMS_PlanoDiario, Resultados_Painel (+ Resultados_* da C29), Uiu_Conhecimento |
| Jobs | Power Automate | GMS_PackListParaFicha (ativo), GMS_Resultados_Painel_Sync, GMS_PlanoMangueira_Sync, GMS_Tempos_Sync, GMS_Conferencia_Diaria, refresh do BI |
| BI | Power BI (GMS_Painel + Mascara_Producao) | **fica** |
| IA / conferência | Python (gms.py, gms_dados.py, Ollama+DuckDB, Conferência SAP) | **fica** |
| Login | Entra ID (conta Danfoss) | reaproveitado |

A migração C29 ("fluxo calcula, lista guarda, app lê") já começou a tirar o cálculo pesado da tela para fluxo +
lista de resultado. **Isso é meio caminho andado para o .NET**: a lista `Resultados_*` vira tabela e o fluxo vira
um `BackgroundService`. O trabalho da C29 não é jogado fora.

---

## 2. Arquitetura alvo (to-be)

Uma linguagem do topo ao fundo: **C#**.

```
Tablets do chão de fábrica
   │  (navegador / PWA)
   ▼
Blazor Web App (Server + render interativo)  ← telas = componentes
   │
   ├── SignalR  → painéis de TV ao vivo (push nativo, sem Timer)
   │
   ▼
ASP.NET Core (API + Domínio)
   ├── Domínio: regras puras e TESTADAS (Turno, Parada/Setup, HoraHora, Tempos)
   ├── BackgroundService (no lugar do Power Automate): rollups, Resultados_*, conferência SAP
   ▼
SQL Server ou PostgreSQL  (no lugar das SharePoint Lists)  ── EF Core
   ▲
   └── Power BI aponta para o banco (DirectQuery/Import) — modelo e DAX preservados
```

Decisões de infra (a confirmar com a TI da Danfoss):
- **Hospedagem dentro da rede** (IIS on-prem ou Azure App Service na assinatura Danfoss). Nada de link externo
  que a DLP bloqueie — mesma restrição que já pesa no Uiu e nos artifacts.
- **Login Entra ID** (os operadores já logam com a conta Danfoss).
- **Banco:** SQL Server se a TI já tiver instância; PostgreSQL se for começar do zero (licença grátis). EF Core
  abstrai os dois — a escolha não trava o código.

---

## 3. Mapeamento 1 a 1

### 3.1 Telas Canvas → componentes Blazor
Cada `scr_*` vira um componente `.razor`. Os blocos repetidos (cabeçalho de OP, seletor de turno, galeria de
cards, teclado numérico, relógio de tela) viram **componentes compartilhados** — hoje são copiados em cada tela.
Agrupamento de corte (ver §5):

| Grupo | Telas | Observação |
|---|---|---|
| A. Esqueleto | Menu / Seleção de setor / Seleção de Gestão / login | primeiro a subir, valida auth e navegação |
| B. Etapas da célula | Mandril, Extrusora, Kanban Mandril, Tubo, Trançagem (+AM-DM-02, Hora-Hora), Cobertura (+Hora-Hora), Bandagem, Vulcanização, Debandagem, Extração/Teste, Bobinadeira (+Refugo), Catenária | o grosso; uma de cada vez |
| C. Fechamento | Finalização, Consulta OP, Ficha Técnica, Volume Diário | packlist/exportação (fluxo GMS_PackListParaFicha junto) |
| D. Montagem | Montagem Hora-Hora, Menu da Montagem | turno NÃO troca automático (regra) |
| E. Painéis de TV | Painel da Célula, Painel da Montagem | SignalR no lugar do Timer/refresh |
| F. Gestão | Conferência GMS × SAP × Packing | encosta no Python da conferência |

### 3.2 SharePoint List → tabela SQL
Uma tabela por lista. A C29 já ensina o truque que vale aqui também: **a coluna leva o nome que a regra já usa**,
para a semântica não se perder. `ID` do SharePoint → chave; datas em UTC gravadas com fuso explícito (a lição do
revisor sobre Extração UTC→BRT vira configuração de uma vez, no `DbContext`).

### 3.3 Power Automate → BackgroundService / Hangfire
Cada fluxo vira um job C# agendado. O padrão C29 (recorrência → lê origens → calcula → trava → grava resultado →
e-mail de falha) é o mesmo, só que em código testável. O refresh do Power BI continua sendo disparado por agenda.

### 3.4 App.Formulas → camada de Domínio (o ponto mais importante)
As funções `fx_*` que são regra de negócio viram **classes puras com testes unitários**:
- `Turno` (05:20–13:57 / 13:57–23:20 / 22:20–05:20; Montagem sem troca automática)
- `ParadaSetup` (parada real nunca soma com tempo excedido; setup = última peça boa → primeira peça boa)
- `HoraHora` (grade oficial, trava de 2 h, meta proporcional na refeição)
- `Tempos` (tempo por tipo da célula: montagem/corte/bundle)

Isso fecha o calcanhar de hoje: hoje essas regras só são "testadas" publicando no Studio e olhando. Em C#, cada
mudança de turno/parada passa por teste antes de ir para a fábrica — e **o revisor continua obrigatório** nessas
classes, como já é no `fx_Turno`.

---

## 4. O que NÃO migrar
- **Power BI / DAX** (`GMS_Painel`, `Mascara_Producao`): o back novo só serve os dados; o modelo e o DAX ficam.
  Reescrever seria perder meses do `GMS_Mestre_BI.md` à toa.
- **Python** (`gms.py`, `gms_dados.py`, Ollama+DuckDB, Conferência SAP): continua em Python no lado dado/IA.
  O .NET chama ou compartilha o banco; não há ganho em reescrever em C#.
- **Entra ID / SAP / Factbird:** integrações que já existem; o .NET fala nativo, não se recria.

---

## 5. Ordem de corte (não pode ser big-bang)
É um MES em produção numa fábrica rodando 3 turnos. O corte é **strangler-fig**: o novo nasce ao lado do velho,
compartilhando o dado, e cada tela migra quando estiver provada. Em nenhum momento a fábrica fica sem apontar.

**Fase 0 — Fundação (sem tocar na fábrica)**
1. Projeto .NET (solução Blazor + API + Domínio + Testes), repositório, pipeline.
2. Banco espelho das listas (EF Core) + **sincronismo bidirecional temporário** SharePoint↔SQL (um job lê a lista
   e grava no banco e vice-versa). Enquanto dura a migração, as duas fontes andam juntas.
3. Portar as regras `fx_*` para o Domínio **com testes** — valida contra casos reais do diário antes de qualquer tela.

**Fase 1 — Esqueleto (grupo A)**
Login Entra, menu e navegação no ar, lado a lado com o Canvas. Operador ainda usa o Canvas; serve para provar auth,
tablet e rede.

**Fase 2 — Primeira etapa piloto (uma tela do grupo B)**
Escolher a etapa mais simples e de menor risco (candidata: **Bobinadeira** ou **Catenária**) e rodar as duas em
paralelo por alguns turnos, conferindo que o dado bate. Só então aposentar o Canvas daquela etapa.

**Fase 3 — Resto da célula (grupo B), uma de cada vez**
Trançagem/AM-DM-02 e Mandril (as maiores e com mais regra) ficam para o fim do grupo, já com o padrão maduro.

**Fase 4 — Fechamento e Montagem (grupos C e D)**
Finalização + packlist (migra o fluxo GMS_PackListParaFicha junto) e Montagem.

**Fase 5 — Painéis de TV (grupo E)**
SignalR substitui o Timer/refresh. Visual igual ao mockup atual (`Mockups/painel_celula_v1_layout.html`).

**Fase 6 — Gestão + desligar o velho (grupo F)**
Conferência SAP, depois **desligar o sincronismo temporário**, apontar o Power BI para o banco novo e desativar o
app Canvas e os fluxos. SharePoint vira arquivo histórico.

Regra de ouro das fases 2–5: **nunca cortar uma etapa sem um período de paralelo** com conferência de dado. O
mesmo cuidado do paralelo papel↔app que você já usou no AM-DM-02.

---

## 6. Riscos e pontos de atenção
- **Esforço.** É o maior ponto. ~30 telas, regras densas, dev solo. Ordem de grandeza realista: **vários meses**
  (6–12) no seu ritmo, não semanas. A fundação (Fase 0) é o que define se vale: se as regras não forem portadas com
  teste, a migração só troca de gaiola.
- **Offline no chão de fábrica.** O Canvas tem offline razoável de fábrica. Blazor Server precisa de conexão viva;
  se a rede da célula oscila, avaliar Blazor WebAssembly/PWA com fila local nas telas de apontamento. **Decidir cedo.**
- **DLP / hospedagem.** Se a TI não liberar hospedar na rede, o projeto trava — é a primeira conversa a ter, antes
  de escrever código.
- **Dado em trânsito.** Durante o paralelo, duas fontes de verdade. O sincronismo precisa de trava e conferência
  (de novo, o padrão C29) para não divergir.
- **SAP continua sendo a verdade** na conferência — isso não muda com a linguagem.

---

## 7. Resumo de uma linha
GMS vira **ASP.NET Core + Blazor + SQL + EF Core**, com as regras de turno/parada/setup em classes testadas e
revisadas; **Power BI e Python ficam**; corte em strangler-fig, etapa por etapa, sempre com paralelo — nunca
big-bang numa fábrica em produção.

---

## 8. Próxima decisão (do William)
Antes de qualquer código, três coisas que só você/TI respondem:
1. **Hospedagem:** a TI libera hospedar o app dentro da rede Danfoss (IIS/Azure)? É o item que mais pode travar tudo.
2. **Offline:** as telas de apontamento precisam funcionar com a rede caindo? (decide Blazor Server × WASM/PWA)
3. **Banco:** já existe instância SQL Server da TI, ou começo em PostgreSQL?

Com essas três, o passo seguinte é detalhar a **Fase 0** (esqueleto da solução + banco espelho + porte das regras
com teste) num plano de implementação executável.
