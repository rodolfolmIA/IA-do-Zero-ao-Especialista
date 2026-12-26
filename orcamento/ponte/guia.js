// GUIA DA PONTE: mostra e copia o código e as permissões. O que aparece em "Ler antes de copiar" é o mesmo texto que vai na cópia. O código copiado leva junto as contas do aplicativo (contas.js),
// para a planilha e o celular fazerem a mesma conta.
(()=>{
'use strict';
const aviso=document.querySelector('#aviso');let t;
const diz=m=>{const d=document.createElement('div');d.textContent=m;aviso.replaceChildren(d);clearTimeout(t);t=setTimeout(()=>aviso.replaceChildren(),7000)};
const le=async f=>{const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw new Error(f);return r.text()};
const TEXTO={codigo:async()=>`${await le('Codigo.gs')}\n\n/* ================= contas do aplicativo: as mesmas do celular ================= */\n\n${await le('../contas.js')}`,permissoes:()=>le('appsscript.json')};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copia]');if(!b)return;const nome=b.dataset.copia;
  try{const p=TEXTO[nome]();
    // o Safari só deixa copiar o que foi buscado depois do toque se a promessa for entregue na hora
    if(window.ClipboardItem&&navigator.clipboard?.write)await navigator.clipboard.write([new ClipboardItem({'text/plain':p.then(x=>new Blob([x],{type:'text/plain'}))})]);else await navigator.clipboard.writeText(await p);
    diz(nome==='codigo'?'Código copiado. Cole no arquivo Código.gs.':'Permissões copiadas. Cole no arquivo appsscript.json.')}
  catch(x){diz('Não consegui copiar. Toque em "Ler antes de copiar", selecione tudo e copie.')}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-ver]');if(!b)return;const q=document.querySelector('#ver-'+b.dataset.ver),abre=q.hidden;
  if(abre&&!q.textContent)try{q.textContent=await TEXTO[b.dataset.ver]()}catch(x){return diz('Não consegui abrir. Confira a internet e tente de novo.')}
  q.hidden=!abre;b.setAttribute('aria-expanded',abre);b.textContent=abre?'Esconder':'Ler antes de copiar';if(abre)q.focus()});
})();
