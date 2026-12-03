# Telas entregues e não publicadas (guardadas em 03/12/2026)

Em 03/12 a pasta `Telas/` virou o espelho exato do pacote `GMS/GMS_2026-12-03_publicado27-11_mais_Montagem_Catenaria.msapp`, que é o publicado de 27/11 mais a Montagem, o Painel da Montagem e a Catenária de 02/12.

Os arquivos desta pasta são as versões que estavam em `Telas/` antes da troca. Elas têm entregas que nunca chegaram ao app publicado.

**Não cole nenhum arquivo daqui inteiro no Studio.** Quase todos ainda trazem o gate do kill switch (`tmr_Composto_*` e `If(varCompostoPermitida, ...)` no `OnVisible`), que foi descartado em 27/11. E eles partem de uma base diferente da publicada: por exemplo, a Trançagem publicada tem os controles com sufixo `_2`, e a daqui tem `_1`. Para trazer uma entrega:

1. Pegue o `_patch_*.md` dela em `Telas/`.
2. Aplique por cima do `.txt` vigente em `Telas/`.
3. Rode o QA.
4. Grave o `.txt` e escreva as linhas de diário.

| Arquivo | Versão guardada | O que tem de não publicado | Patch em `Telas/` |
|---|---|---|---|
| `Formulas.txt` | v3.0.21 | v3.0.20 (autonomia de fio, MEL-280) e v3.0.21 (Tempos por tipo, MEL-132) | `_patch_Tempos_por_Tipo.md` |
| `scr_Montagem_HoraHora.txt` | v0.5.2 | Tempos por tipo (MEL-132), `fx_Num`, `fx_MotivoTempoExcedido`, aviso "sem conexão" | `_patch_Tempos_por_Tipo.md`, `_colar_Montagem_DescontoParada.md` |
| `scr_selecaosetor_Montagem.txt` | — | troca de 1 linha do Tempos por tipo (MEL-132) | `_patch_Tempos_por_Tipo.md` |
| `scr_PainelCelula_1.txt` | 0.14.3 no rótulo | 3 propriedades que o histórico do git mostra como entregues depois (o índice cita a v0.15.1, de 05/11) | `_patch_PainelCelula_*` |
| `scr_mandril_1.txt` | 0.5.5 | 1 propriedade entregue e não publicada | `_patch_Mandril_Cancelada_2026-11-05.md` |
| `scr_Finalização_1.txt` | 0.4.4 | pallet nunca sobrescrito, exclusão de lance registrada | `_patch_Finalizacao_RegistrarPallet1.md` |
| `scr_Cobertura_2.txt` | 0.3.3 | botão Hora-Hora, outra mangueira, alerta de spec, auto-refresh | — |
| `scr_Bandagem_1.txt` | 0.3.1 | outra mangueira, alertas, auto-refresh | — |
| `scr_Debandagem_2.txt` | 0.3.1 | outra mangueira, auto-refresh | — |
| `scr_Vulcanizacao_1.txt` | 0.3.5 | outra mangueira, guarda e auto-refresh | — |
| `scr_ExtrusoraMandril_1.txt` | 0.3.0 | OP por dropdown do plano | `_patch_OP_Dropdown_Plano.md` |
| `scr_FichaTecnica_1.txt` | 1.2.2 | ajuste das abas | — |
| `scr_HoraHora_Cobertura_1.txt` | 0.2.0 | Hora-Hora da Cobertura v0.2.0 | — |
| `scr_HoraHora_Trancagem_2.txt` | 0.7.3 | máquina ativa segue `Cimento_Maquina` (MEL-272) | `_patch_Cimento_Trancagem_2026-11-13.md` (seção 4b) |
| `scr_Trancagem_4.txt` | 0.4.0 com `_1` | igual em versão à publicada; a diferença é o sufixo dos controles e o gate | — |
| `scr_ConferenciaSAP.txt` | 0.1.2 | ajustes da conferência | — |
| `scr_tubo_1.txt`, `scr_selecaosetor_1.txt`, `Menu_1.txt` | — | pequenas diferenças mais o gate | — |
| `OnError.txt` | — | o "silenciador" de erros do kill switch (MEL-274), descartado | não aplicar |

A primeira da fila é o Tempos por tipo (MEL-132): entra depois que a carga do `GMS_Tempos_Sync` v1.1.0 for conferida.
