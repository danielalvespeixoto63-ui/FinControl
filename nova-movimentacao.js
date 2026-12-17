console.log("Fincontrol carregado com sucesso!");

const formulario = document.querySelector(".movimentacao-formulario");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const dados = new FormData(formulario);
    const movimentacao = Object.fromEntries(dados);

    console.table(movimentacao);
});