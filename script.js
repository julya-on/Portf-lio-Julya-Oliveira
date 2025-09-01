     
let botao = document.querySelector("#botao");
let mensagem = document.querySelector("#mensagem");
let resposta = document.querySelector("#resposta");

botao.addEventListener("click", () => {
    // Limpa o campo da mensagem 
    resposta.innerHTML="Mensagem enviada!" 
    mensagem.value = "";

});