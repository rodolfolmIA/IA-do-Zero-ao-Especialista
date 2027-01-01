// RELÓGIO DA AULA: marca a aula como assistida quando a pessoa passa de metade do tempo previsto. Sem tela: só a regra, com hora de teste.
// As sete regras: só com a página à vista; para depois de 3 minutos sem sinal; soma as visitas; duas abas contam uma vez; marca uma vez; “não assistida” manda; aula feita nem começa. Testes: kit/relogio.teste.js.
(raiz=>{
'use strict';
const SILENCIO=180,PASSO=5; // para depois de 3 minutos sem sinal; um tique nunca conta mais de 5 s (o celular pode ter dormido)
// loja: onde ficam os segundos deste aparelho ({ler,gravar}). aba: um nome por aba, para a mesma aula não contar em dobro
function cria({id,min,loja,aba,pronta=()=>false,recusou=()=>false,marca}){
  let ultimo=null,sinalEm=null,visivel=true,video=false,acabou=false;const meta=min*60/2;
  const le=()=>{const x=loja.ler(id);return x&&typeof x==='object'?x:{s:0}},total=()=>le().s||0;
  function bate(t){ // t em segundos
    if(sinalEm==null)sinalEm=t;const antes=ultimo;ultimo=t;if(acabou||antes==null)return estado(t);if(pronta()||recusou()){acabou=true;return estado(t)}
    let d=Math.min(PASSO,t-antes);if(d<=0||!visivel)return estado(t);if(!video)d=Math.min(d,sinalEm+SILENCIO-antes);else sinalEm=t;if(d<=0)return estado(t);
    const x=le();if(x.aba&&x.aba!==aba&&t-x.t<PASSO*2)return estado(t); // outra aba está contando esta aula
    const s=(x.s||0)+d;if(s>meta){acabou=true;loja.gravar(id,null);marca(id)}else loja.gravar(id,{s,aba,t});return estado(t)}
  const estado=t=>({segundos:total(),meta,acabou,contando:!acabou&&visivel&&(video||sinalEm==null||t-sinalEm<SILENCIO)});
  return{bate,sinal:t=>{sinalEm=t},visivel:(v,t)=>{visivel=v;ultimo=t;if(v)sinalEm=t},video:(v,t)=>{video=v;sinalEm=t},estado,
    texto:()=>`${Math.floor(total()/60)} de ${Math.floor(meta/60)} minutos para marcar sozinha`}}
raiz.RELOGIO={cria,SILENCIO};
if(typeof module==='object')module.exports=raiz.RELOGIO;
})(typeof window==='object'?window:globalThis);
