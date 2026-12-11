// Lote 1: ficha 3951, status_processo (field_11) Cancelada -> Cancelado.
// Rodar no console (F12) numa aba logada em https://danfoss.sharepoint.com/sites/OperationsGuaratingueta/
// So grava se o valor atual ainda for "Cancelada". Ao final baixa Gravado_lote_1.json (log para reverter).
(async()=>{
const site="https://danfoss.sharepoint.com/sites/OperationsGuaratingueta/_api/";
const h={Accept:'application/json;odata=nometadata'};
const dg=(await fetch(site+"contextinfo",{method:'POST',headers:h}).then(r=>r.json())).FormDigestValue;
const hm={...h,'Content-Type':'application/json;odata=nometadata','X-RequestDigest':dg,'IF-MATCH':'*','X-HTTP-Method':'MERGE'};
const U=site+"web/lists/getbytitle('ficha_producao')/items(3951)";
const log=[];
const c=await fetch(U+"?$select=ID,field_11",{headers:h}).then(r=>r.json());
if(c.field_11==="Cancelada"){
  const r=await fetch(U,{method:'POST',headers:hm,body:JSON.stringify({field_11:"Cancelado"})});
  log.push({ID:3951,campo:"field_11",antes:"Cancelada",depois:"Cancelado",status:r.status});
}else log.push({ID:3951,campo:"field_11",pulado:true,atual:c.field_11});
console.log(log);
const a=document.createElement('a');
a.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,1)],{type:'application/json'}));
a.download='Gravado_lote_1.json';a.click();
})();
