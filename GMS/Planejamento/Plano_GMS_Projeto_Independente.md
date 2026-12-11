# Plano do GMS como projeto independente (open-source / MES generalizado)

> **Contexto novo (11/12/2026):** o William saiu da Danfoss com os **direitos do software GMS** e vai dar sequência
> como **projeto independente**. O GMS que rodava na Danfoss foi descartado. Decisões dele nesta data:
> - **Natureza:** projeto **open-source / portfólio** — código público + demo rodando, para mostrar competência.
> - **Domínio:** **generalizar** para um MES configurável; a célula de mangueira hidráulica vira **configuração de referência**, não o produto inteiro.
> - **Linguagem:** C# / .NET (ASP.NET Core + Blazor + EF Core + SQL) — já decidido.
>
> Consequência central: **não é mais migração de sistema vivo** (não há corte em paralelo, não há fábrica para
> aposentar). É **reconstrução greenfield** aproveitando o código e o conhecimento. Documento de planejamento
> (Fase 0); nada é construído sem o "sim" do William a cada fase.
>
> Este arquivo substitui a versão v1 (migração dentro da Danfoss), que assumia rede interna/Entra/SAP/DLP — nada disso vale mais.

---

## 1. O que o projeto é agora

Três entregáveis, nesta prioridade:

1. **Core de MES generalizado** — motor configurável de processos de manufatura, com as regras de negócio (turno,
   parada×tempo excedido, setup, Hora-Hora, tempos por tipo) como **domínio puro e testado**. É o que prova competência.
2. **Configuração de referência: a célula de mangueira hidráulica** — as 8 etapas (Mandril → Tubo → Trançagem →
   Cobertura → Bandagem → Vulcanização → Debandagem → Extração/Teste) + Montagem viram **dado de configuração**
   (seed), não código fixo. Mostra o core funcionando num caso real e rico.
3. **Demo pública + documentação** — alguém abre o link, loga num usuário de demo, vê a fábrica "rodando" com dado
   sintético, aponta produção, vê o painel ao vivo. README conta a história (de Power Platform a .NET, o porquê das regras).

O que o projeto **não** precisa ter (porque é portfólio/OSS, não SaaS comercial): multi-tenant, cobrança, onboarding
de clientes, isolamento por empresa. Um banco, um deploy, dado de demo. Simples de propósito.

---

## 2. O que entra, o que sai, o que vira referência

| | Hoje (Power Platform, Danfoss) | No projeto independente |
|---|---|---|
| Telas | Canvas (Power Fx) | **Reescrever** em Blazor, genéricas por tipo de etapa |
| Regra de negócio | `App.Formulas` | **Reescrever** como domínio C# testado e **configurável** (turnos, metas, tipos de tempo viram parâmetro) |
| Dados | SharePoint Lists | SQL/PostgreSQL via EF Core; **modelo generalizado** (ver §4) |
| Jobs | Power Automate | BackgroundService / Hangfire em C# |
| Login | Entra ID Danfoss | **Sai.** ASP.NET Identity próprio (ou Auth0/Entra External ID); usuário demo na versão pública |
| SAP / Factbird | conectores Danfoss | **Saem.** No máximo viram conector opcional/exemplo, com dado fake |
| Hospedagem interna / DLP | obrigatória na rede | **Sai.** Nuvem pública (Azure, Fly.io, Render — o que for barato/grátis p/ demo) |
| Power BI / DAX | painéis internos | **Sai do runtime público** (precisa licença, não é OSS-friendly). O **DAX vira especificação** do que os dashboards calculam; os painéis são **reconstruídos dentro do app** (gráficos Blazor) |
| IA local (Ollama + DuckDB) | assistente Uiu | **Fica como módulo opcional** — é OSS-friendly e um bom diferencial |
| Dado real Danfoss (PNs, specs, exports SAP, nomes) | — | **Fora.** Gerar **dado sintético** que pareça real. Nada proprietário no repositório público |
| Nome "GMS / Guaratinguetá" | — | **Trocar** por nome neutro (referencia a planta/cidade da Danfoss) — decisão do William |

---

## 3. Arquitetura alvo

```
Navegador / tablet / PWA  (demo pública ou instalação própria)
   │
   ▼
Blazor Web App  ← telas genéricas por TIPO de etapa (apontamento, hora-hora, painel)
   │   SignalR → painéis ao vivo
   ▼
ASP.NET Core (API + Domínio)
   ├── Domínio CONFIGURÁVEL e testado: Turno, ParadaSetup, HoraHora, Tempos, Meta
   ├── Dashboards no próprio app (gráficos), no lugar do Power BI
   ├── BackgroundService: rollups, agregados (o padrão C29 em código)
   └── Módulo IA opcional (Ollama + DuckDB)
   ▼
PostgreSQL (EF Core)  ← modelo generalizado + seed da célula de mangueira
```

- **Banco:** PostgreSQL (grátis, OSS-friendly, roda em qualquer nuvem de demo). EF Core abstrai; trocar por SQL Server depois é barato.
- **Login:** ASP.NET Identity (simples, sem dependência externa) + conta `demo` na versão pública.
- **Deploy:** container único; CI publica a demo a cada push na `main`.

---

## 4. O coração: modelo de domínio generalizado

O pulo do gato da generalização é parar de ter "8 telas de 8 etapas" e passar a ter **um modelo de processo
configurável**, com a mangueira sendo só um registro de configuração.

**Conceitos genéricos (tabelas + classes):**
- `Processo` (ex.: "Célula de mangueira") → tem uma sequência de `Etapa` (Mandril, Tubo, …) ligadas por `Transicao`.
- `Etapa` tem um **tipo** (apontamento simples, hora-hora, com inspeção, com kanban…) que decide qual componente Blazor renderiza.
- `Turno` configurável (início/fim, hora extra, se troca automático) — hoje é `fx_Turno` hardcoded; vira dado.
- `Meta` / `TempoPadrao` por produto/etapa configuráveis (hoje `fx_TipoTempo`, `fx_TempoMinPc`).
- `OrdemProducao`, `Apontamento` (ex-`ficha_producao`), `Evento` (ex-`Eventos_Producao`, parada/pausa), `Refugo`.

**Regras que viram domínio puro testado (o que prova a engenharia):**
- `Turno`: janelas configuráveis; o caso mangueira (1º 05:20–13:57; 2º até 23:20; 3º 22:20–05:20) vira uma config.
- `ParadaSetup`: parada real **nunca** soma com tempo excedido; setup = última peça boa → primeira peça boa.
- `HoraHora`: grade por turno, trava após a janela, meta proporcional na refeição.
- `Tempos`: tempo por tipo (montagem/corte/bundle) como estratégia plugável.

Cada regra ganha **testes unitários** com casos reais extraídos do histórico (anonimizados). É o calcanhar de hoje
(Power Fx não testa) virando o ponto forte do portfólio.

---

## 5. Ordem de construção (greenfield, não cutover)

**Fase 0 — Fundação**
1. Solução .NET (Blazor + API + Domínio + Testes), repositório **público**, licença, CI/deploy da demo.
2. Modelo de domínio generalizado (§4) no EF Core + PostgreSQL.
3. Regras de negócio no domínio **com testes**, a partir de casos reais anonimizados — valida antes de qualquer tela.

**Fase 1 — Esqueleto + seed da mangueira**
Login, menu, e o **seed** que cria a célula de mangueira como configuração. Nada de produção ainda; prova que o
core descreve a fábrica real por dado.

**Fase 2 — Apontamento (componentes genéricos por tipo de etapa)**
Uma tela genérica por tipo cobre várias etapas de uma vez (é o ganho da generalização: não são 8 telas, são ~4 tipos).
Começar pelo tipo mais simples; depois hora-hora, inspeção, kanban.

**Fase 3 — Painéis ao vivo + dashboards no app**
SignalR nos painéis (Célula/Montagem) e os indicadores do Power BI reconstruídos em gráfico Blazor (o DAX é a spec).

**Fase 4 — Gerador de dado sintético + demo redonda**
Um gerador popula um turno/dia plausível (produção, paradas, refugo) para a demo pública ter o que mostrar sem
nenhum dado da Danfoss. Afinar a demo para abrir e impressionar em 1 minuto.

**Fase 5 — Extras opcionais**
Módulo IA (Ollama+DuckDB), conector de exemplo (um "SAP fake"), documentação da arquitetura e da história.

MVP de portfólio = **Fases 0–4**. A generalização completa (todo tipo de linha de manufatura) é evolução contínua;
não precisa estar pronta para a demo valer.

---

## 6. Cuidados de open-source (importantes)
- **Zero dado/marca Danfoss** no repositório público: PNs, specs de mangueira, exports SAP, nomes de pessoas,
  URLs de SharePoint, "Guaratinguetá/Danfoss" em nome/texto. Tudo sintético. (Mesma linha que você já seguiu no TCC.)
- **Licença:** definir uma. Para portfólio, permissiva (MIT ou Apache-2.0) costuma ser a melhor — deixa qualquer um
  rodar e você aparece. Copyleft (GPL) só se quiser forçar quem usar a abrir também. **Decisão sua.**
- **Nome do projeto:** "GMS = Guaratinguetá Manufacturing System" amarra à planta. Escolher um nome neutro próprio.
- **Direitos:** você tem o software; confirme que a documentação pública não expõe processo proprietário da Danfoss
  (o *como* de uma regra genérica de MES é seu; uma especificação interna de produto Danfoss não é).

---

## 7. Riscos
- **Esforço.** Greenfield + generalização é mais que um porte 1-a-1. MVP (Fases 0–4) ainda é **vários meses** solo.
  A generalização tenta o over-engineering: segurar o escopo em "mangueira como config", não em "todo MES possível".
- **Demo barata e sempre no ar.** Nuvem grátis hiberna/some; escolher algo que aguente a demo ficar de pé (custo baixo, não zero-manutenção).
- **Dashboards sem Power BI.** Reconstruir os indicadores em gráfico dá trabalho; o DAX existente encurta (diz o que calcular), mas não é copiar-colar.
- **Tentação de arrastar dado real.** O atalho de "só trocar os nomes depois" vaza cedo ou tarde. Dado sintético desde a Fase 0.

---

## 8. Resumo de uma linha
GMS renasce como **MES open-source generalizado em .NET/Blazor/PostgreSQL**, com as regras de turno/parada/setup
num **domínio configurável e testado**, a **célula de mangueira como configuração de referência**, **dado 100%
sintético**, dashboards no próprio app e uma **demo pública** — reconstrução do zero, não migração.

---

## 9. Próximas decisões (do William)
1. **Nome** do projeto independente (neutro, sem Danfoss/Guaratinguetá).
2. **Licença** (recomendo MIT para portfólio; sua escolha).
3. **Onde hospedar a demo** (tem conta Azure/outra? ou começo pela mais barata?).

Com isso, o passo seguinte é detalhar a **Fase 0** (solução + modelo generalizado + regras com teste) num plano executável.
