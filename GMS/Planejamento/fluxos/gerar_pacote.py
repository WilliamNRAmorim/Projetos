"""Gera a definicao do GMS_Resultados_Painel_Sync e o pacote .zip (Power Automate > Import package legacy).
Uso: python gerar_pacote.py <pasta_de_saida>. A definicao .json fica ao lado deste arquivo. MEL-286, C29 Fase 1."""
import json, sys, io, zipfile, pathlib
NOME = "GMS_Resultados_Painel_Sync"
SITE = "https://danfoss.sharepoint.com/sites/OperationsGuaratingueta"
PROD, PARA, RESU = "d13a93aa-5b29-403f-b7d2-a6d2d1db781c", "189dc512-5a9c-4c4b-99c7-33379dea47a3", "c232af8c-baf2-4dbd-8ebb-9629f43dab4c"
CEL = ["AUW", "FF1", "FF2", "HIGH", "FIRE", "AGCO", "BUNDLE", "PRENSAS", "CORTE-FF", "CORTE-HIGH/FIRE", "CORTE-AUW", "CORTE-AGCO"]  # fx_CelulasMontagem
TOPO = 2000  # ultimas N linhas por ID (a lista passa de 5.000 e Data nao e indexada); a trava confere se cobre a janela
API = "/providers/Microsoft.PowerApps/apis/"
def acao(con, op, par, depois):
    return {"runAfter": depois, "type": "OpenApiConnection", "inputs": {"host": {"connectionName": con, "operationId": op, "apiId": API + con},
            "parameters": par, "authentication": "@parameters('$authentication')"}}
def ler(uri, depois):
    return acao("shared_sharepointonline", "HttpRequest", {"dataset": SITE, "parameters/method": "GET", "parameters/uri": uri,
            "parameters/headers": {"Accept": "application/json;odata=nometadata"}}, depois)
def sel(de, campos):
    return {"runAfter": {de: ["Succeeded"]}, "type": "Select", "inputs": {"from": f"@body('{de}')?['value']",
            "select": {k: f"@item()?['{v}']" for k, v in campos.items()}}}
OK = {"Desde": ["Succeeded"]}
cobre = lambda a: f"or(less(length(body('{a}')?['value']),{TOPO}),less(coalesce(last(body('{a}')?['value'])?['field_1'],''),outputs('Desde')))"
METR = "Fechadas,Pecas,SomaMeta,SomaReal,Acima,AcimaMin,SemMetaF,ParadaRealMin,ExcedidoMin"
acoes = {
 "Desde": {"runAfter": {}, "type": "Compose", "inputs": "@formatDateTime(addDays(convertFromUtc(utcNow(),'E. South America Standard Time'),-32),'yyyy-MM-dd')"},
 "Ler_Producao": ler(f"_api/web/lists(guid'{PROD}')/items?$select=ID,field_1,field_2,field_3,field_6,field_9,field_10,field_13,DuracaoRealMin&$orderby=ID desc&$top={TOPO}", OK),
 "Ler_Paradas": ler(f"_api/web/lists(guid'{PARA}')/items?$select=ID,field_1,field_2,field_3,field_5,field_6&$orderby=ID desc&$top={TOPO}", OK),
 "Ler_Resultados": ler(f"_api/web/lists(guid'{RESU}')/items?$select=ID,Title,{METR}&$filter=DataProd ge datetime'@{{outputs('Desde')}}T00:00:00Z'&$top=5000", OK),
 "Producao": sel("Ler_Producao", {"Data": "field_1", "Turno": "field_2", "Celula": "field_3", "QtdOT": "field_6", "QtdProduzida": "field_9", "MetaHora": "field_10", "Status": "field_13", "DuracaoRealMin": "DuracaoRealMin"}),
 "Paradas": sel("Ler_Paradas", {"Data": "field_1", "Turno": "field_2", "Celula": "field_3", "Motivo": "field_5", "TempoParadoMin": "field_6"}),
 "Run_script": acao("shared_excelonlinebusiness", "RunScriptProd", {
    "source": "me", "drive": "b!yYBWhmm00U6tQWwDp_5Ovi04nn4hBlVFi8JcF_dyvxwCcM3Pn42dSZ-4jiuWaFbm", "file": "015E3M6Z63W36GKADF2JDLAEUBXWVBKFF5",
    "scriptId": "ms-officescript%3A%2F%2Fonedrive_business_itemlink%2F015E3M6Z5EJF75E3CK3RCJFILOGXMSMZNS",
    "ScriptParameters/producaoJson": "@{string(body('Producao'))}", "ScriptParameters/paradasJson": "@{string(body('Paradas'))}",
    "ScriptParameters/celulasJson": json.dumps(CEL), "ScriptParameters/existentesJson": "@{string(body('Ler_Resultados')?['value'])}",
    "ScriptParameters/desde": "@{outputs('Desde')}"}, {"Producao": ["Succeeded"], "Paradas": ["Succeeded"], "Ler_Resultados": ["Succeeded"]}),
 "Trava": {"runAfter": {"Run_script": ["Succeeded"]}, "type": "Compose",
    "inputs": f"@div(1,if(and(equals(json(body('Run_script')?['result'])?['ok'],true),{cobre('Ler_Producao')},{cobre('Ler_Paradas')}),1,0))"},
 "Gravar": {"runAfter": {"Trava": ["Succeeded"]}, "type": "Foreach", "foreach": "@json(body('Run_script')?['result'])?['linhas']", "operationOptions": "Sequential",
    "actions": {"Gravar_linha": acao("shared_sharepointonline", "HttpRequest", {"dataset": SITE, "parameters/method": "POST",
        "parameters/uri": f"_api/web/lists(guid'{RESU}')/items@{{if(equals(items('Gravar')?['id'],0),'',concat('(',items('Gravar')?['id'],')'))}}",
        "parameters/headers": {"X-HTTP-Method": "@{if(equals(items('Gravar')?['id'],0),'POST','MERGE')}", "IF-MATCH": "*", "Accept": "application/json;odata=nometadata", "Content-Type": "application/json;odata=nometadata"},
        "parameters/body": "@{string(removeProperty(setProperty(setProperty(items('Gravar'),'DataProd',concat(items('Gravar')?['DataProd'],'T12:00:00Z')),'CalculadoEm',utcNow()),'id'))}"}, {})}},
 # sinal de vida: 1 linha (Title MON|PULSO, sem DataProd) regravada a cada ciclo bom; a tela volta ao calculo vivo se ela envelhecer
 "Ler_Pulso": ler(f"_api/web/lists(guid'{RESU}')/items?$select=ID&$filter=Title eq 'MON|PULSO'&$top=1", {"Gravar": ["Succeeded"]}),
 "Pulso": acao("shared_sharepointonline", "HttpRequest", {"dataset": SITE, "parameters/method": "POST",
        "parameters/uri": f"_api/web/lists(guid'{RESU}')/items@{{if(empty(body('Ler_Pulso')?['value']),'',concat('(',first(body('Ler_Pulso')?['value'])?['ID'],')'))}}",
        "parameters/headers": {"X-HTTP-Method": "@{if(empty(body('Ler_Pulso')?['value']),'POST','MERGE')}", "IF-MATCH": "*", "Accept": "application/json;odata=nometadata", "Content-Type": "application/json;odata=nometadata"},
        "parameters/body": '{"Title":"MON|PULSO","CalculadoEm":"@{utcNow()}"}'}, {"Ler_Pulso": ["Succeeded"]}),
 # no maximo 1 aviso por hora enquanto a falha durar; minuto do INICIO da rodada, senao falha demorada nunca avisa
 "Avisar": {"runAfter": {"Pulso": ["Failed", "Skipped", "TimedOut"]}, "type": "If", "expression": {"less": ["@int(formatDateTime(coalesce(trigger()?['startTime'],utcNow()),'mm'))", 10]}, "else": {"actions": {}},
    "actions": {"E-mail_de_falha": acao("shared_office365", "SendEmailV2", {"emailMessage/To": "william.amorim@danfoss.com", "emailMessage/Subject": NOME + " falhou",
        "emailMessage/Body": "<p>O fluxo " + NOME + " falhou e o Painel Montagem pode mostrar turno fechado desatualizado.</p><p>Erro do script: @{coalesce(json(coalesce(body('Run_script')?['result'],'{}'))?['erro'],'nenhum; veja o passo com erro no historico do fluxo')}</p>",
        "emailMessage/Importance": "Normal"}, {})}},
 # sem isto a rodada que falhou apareceria como Succeeded no historico
 "Marcar_falha": {"runAfter": {"Avisar": ["Succeeded", "Failed", "TimedOut"]}, "type": "Terminate", "inputs": {"runStatus": "Failed", "runError": {"message": "Resultados_Painel nao foi atualizada; veja o passo com erro"}}},
}
definicao = {"$schema": "https://schema.management.azure.com/providers/Microsoft.Logic/schemas/2016-06-01/workflowdefinition.json#", "contentVersion": "1.0.0.0",
 "parameters": {"$connections": {"defaultValue": {}, "type": "Object"}, "$authentication": {"defaultValue": {}, "type": "SecureObject"}},
 "triggers": {"Recurrence": {"type": "Recurrence", "recurrence": {"frequency": "Minute", "interval": 10, "startTime": "2026-12-11T00:00:00", "timeZone": "E. South America Standard Time"},
              "runtimeConfiguration": {"concurrency": {"runs": 1}}}}, "actions": acoes}
F = "8f0c2d5e-6b1a-4c37-9e42-c29000000286"
CONS = {"shared_sharepointonline": ("SharePoint", "a1", "b1"), "shared_excelonlinebusiness": ("Excel Online (Business)", "a2", "b2"), "shared_office365": ("Office 365 Outlook", "a3", "b3")}
rid = lambda x: f"{x}000000-0000-4000-8000-c29000000286"
res = {F: {  # a chave do manifesto TEM de ser o nome da pasta do fluxo; diferente, a importacao fica parada em Running
       "type": "Microsoft.Flow/flows", "suggestedCreationType": "New", "creationType": "Existing, New, Update", "details": {"displayName": NOME},
       "configurableBy": "User", "hierarchy": "Root", "dependsOn": [rid(x) for c in CONS.values() for x in c[1:]]}}
for k, (n, a, b) in CONS.items():
    res[rid(a)] = {"id": API + k, "name": k, "type": "Microsoft.PowerApps/apis", "suggestedCreationType": "Existing", "details": {"displayName": n}, "configurableBy": "System", "hierarchy": "Child", "dependsOn": []}
    res[rid(b)] = {"type": "Microsoft.PowerApps/apis/connections", "suggestedCreationType": "Existing", "creationType": "Existing", "details": {"displayName": n}, "configurableBy": "User", "hierarchy": "Child", "dependsOn": [rid(a)]}
arqs = {"manifest.json": {"schema": "1.0", "details": {"displayName": NOME, "description": "C29 Fase 1", "createdTime": "2026-12-10T14:00:00Z", "packageTelemetryId": F, "creator": "N/A", "sourceEnvironment": ""}, "resources": res},
 "Microsoft.Flow/flows/manifest.json": {"packageSchemaVersion": "1.0", "flowAssets": {"assetPaths": [F]}},
 f"Microsoft.Flow/flows/{F}/definition.json": {"name": F, "id": "/providers/Microsoft.Flow/flows/" + F, "type": "Microsoft.Flow/flows", "properties": {"apiId": API + "shared_logicflows", "displayName": NOME, "definition": definicao,
     "connectionReferences": {k: {"connectionName": k, "source": "Embedded", "id": API + k, "tier": "NotSpecified"} for k in CONS}, "flowFailureAlertSubscribed": False, "isManaged": False}},
 f"Microsoft.Flow/flows/{F}/apisMap.json": {k: rid(c[1]) for k, c in CONS.items()},
 f"Microsoft.Flow/flows/{F}/connectionsMap.json": {k: rid(c[2]) for k, c in CONS.items()}}
if __name__ == "__main__":
    pathlib.Path(__file__).with_name(NOME + ".definition.json").write_text(json.dumps(definicao, indent=1, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
    b = io.BytesIO()
    with zipfile.ZipFile(b, "w", zipfile.ZIP_DEFLATED) as z:
        for k, v in arqs.items():
            i = zipfile.ZipInfo(k, (2026, 12, 10, 0, 0, 0)); i.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(i, json.dumps(v, ensure_ascii=True, separators=(",", ":")))
    pathlib.Path(sys.argv[1], NOME + ".zip").write_bytes(b.getvalue()); print(len(b.getvalue()))
