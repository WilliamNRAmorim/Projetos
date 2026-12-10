# GMS_Resultados_Painel_Sync (C29 Fase 1, Montagem, MEL-286)

**Estado em 10/12/2026: LIGADO às 12:26 com o "sim" do William; agendamento a cada 10 min a partir de 11/12 00:00.** Nenhuma tela publicada lê a lista ainda. Teste antes de ligar: 1ª rodada 2 min 39 s, 242 linhas criadas (08/11 a 10/12); 2ª rodada 5 s, 0 linhas regravadas, só o pulso. Lista x conta independente nas origens: 0 diferença nas 242 linhas, sem repetidos. Não testados na prática: atualização de linha de produção já existente (só a do pulso), linha zerada e e-mail de falha. Teste manual exige o fluxo ligado.
Regra de negócio e colunas: `C29_Fase1_PainelMontagem.md`. Script: `GMS_ResultadosPainel.ts` v1.1.0.
Definição completa do fluxo: `fluxos/GMS_Resultados_Painel_Sync.definition.json` (gerada por `fluxos/gerar_pacote.py`, que também monta o .zip de importação).

| Peça | Onde | Id |
|---|---|---|
| Fluxo `GMS_Resultados_Painel_Sync` | Power Automate, ambiente Personal Productivity | d76512f1-b08c-46d8-a4d4-a8d84368ff92 |
| Lista `Resultados_Painel` | site OperationsGuaratingueta, `Title` indexado e único, `DataProd` indexado | c232af8c-baf2-4dbd-8ebb-9629f43dab4c |
| `GMS_ResultadosPainel_v110.osts` | OneDrive do William, Documents/Office Scripts | 015E3M6Z5EJF75E3CK3RCJFILOGXMSMZNS |
| `GMS_Motor_C29.xlsx` (vazia, só para rodar o script; não apagar) | mesma pasta | 015E3M6Z63W36GKADF2JDLAEUBXWVBKFF5 |

Conferência com dado real (10/12, sem gravar): script x segunda conta independente = 0 diferença em 808 grupos (histórico inteiro) e 70 (semana).

## O que muda em relação ao desenho de 10/12
| Ponto | Desenho | Agora | Motivo |
|---|---|---|---|
| Gravação | todas as linhas a cada ciclo | só as novas ou alteradas | 12 células × 3 dias × 3 turnos a cada 3 min = até ~52 mil gravações/dia; estoura o limite da licença |
| Cadência | 3 min | 10 min | a tela só lê turno fechado; ~1.400 ações/dia em vez de ~4.800 |
| Janela | D−2..D | D−32..D | OT iniciada na sexta e finalizada na segunda tem `Data` = sexta; com D−2 a linha ficaria errada para sempre, e a tela usa a lista quando a linha existe |
| OT reaberta ou movida | linha antiga ficava com o valor velho | volta zerada | sem isso o painel mostraria peça que não existe |

## Revisão de 10/12 (`revisor`): pode ligar após uma rodada manual; NÃO publicar a tela ainda
| # | Onde | Problema | Correção |
|---|---|---|---|
| P1 | tela | turno recém-fechado: a lista atrasa até 10 min e a OT fechada no fim do turno some do total | dia produtivo atual fica sempre no cálculo vivo |
| P2 | fluxo | OT finalizada ou corrigida depois de D−7 nunca entra numa linha que já existe, e a tela navega 31 dias | janela D−32 (FEITO no fluxo) |
| P3 | fluxo + tela | sem mudança não há gravação, então ninguém percebe o fluxo parado | linha `MON\|PULSO` com `CalculadoEm` a cada ciclo (FEITO no fluxo); pulso com mais de 30 min = cálculo vivo |
| P4 | tela | 12 consultas à rede a cada 30 s; erro de rede pode não cair no cálculo vivo | carregar o dia numa coleção, com `IfError` |
| P5 | tela | ficha lê a lista também em VIVO e DIA, e pode divergir do card | condicionar ao modo |
| L1 | fluxo | o aviso usa o minuto do fim da execução; falha demorada pode nunca avisar | hora de início do gatilho; rodada com erro termina como Failed (FEITO) |
| P6 | tela | o patch não alivia o app: AO VIVO e histórico seguem baixando até 2.000 OTs + 2.000 paradas (AO VIVO a cada 2 min) e refazendo toda a conta | dia anterior em turno fechado lê só a lista, sem baixar as origens; medir antes de mexer no AO VIVO |

Na rodada manual: conferir que o POST cria a linha e que a segunda rodada grava perto de 0.

## Passos
1. **Recurrence**: 10 min, fuso `E. South America Standard Time`, concorrência 1.
2. **Compose** `desde`: `formatDateTime(addDays(convertFromUtc(utcNow(),'E. South America Standard Time'),-32),'yyyy-MM-dd')`.
3. **HTTP SharePoint** (GET, só as colunas usadas): últimas 2.000 linhas por ID de `Producao_Montagem` e `Paradas_Montagem`
   (sem filtro por `Data`: a coluna não é indexada e a lista passa de 5.000 em breve) e `Resultados_Painel` com `DataProd ge desde`.
   Dois **Select** trocam `field_N` pelos nomes do script.
4. **Run script** `GMS_ResultadosPainel_v110`: as 3 leituras em `string(...)`, as 12 células de `fx_CelulasMontagem` e `desde`.
5. **Compose (trava)**: erra de propósito se `ok` não for true ou se as 2.000 linhas não alcançarem o início da janela.
6. **Apply to each** em `linhas` (sequencial), HTTP SharePoint: `id` 0 = POST; senão MERGE com IF-MATCH `*`. Nunca DELETE.
7. **Ler_Pulso / Pulso**: cria ou regrava a linha `MON|PULSO` (sem `DataProd`) ao fim de cada ciclo bom.
8. **E-mail** só para o William quando o laço ou o pulso falhar, expirar ou for pulado, com o `erro` do script; no máximo 1 aviso por hora.

Nasce **desligado**. Antes de ligar: rodar uma vez à mão e conferir a lista com o painel vivo no mesmo turno fechado.
Enquanto o fluxo estiver parado, as linhas já gravadas envelhecem e a tela continua lendo: se desligar, esvaziar a lista
ou voltar a tela para o cálculo vivo.
