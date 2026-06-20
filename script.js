const botao=document.getElementById('meubotao');
const paragrafo=document.getElementById('mensagem');
botao.onclick=function(){
  paragrafo.innerHTML='botao clicado';
  paragrafo.style.color='red';
}