
console.log("JavaScript carregado!");

const imagem = document.getElementById("imagem");

const botaoAnterior = document.getElementById("anterior")

const botaoProximo = document.getElementById("proximo");

const imagens =[
    "/assets/UIX.png",
    "/assets/Design sem nome (1).png",
    "/assets/Design sem nome (2).png",
    "/assets/Design sem nome (3).png"
];

let indiceAtual = 0;

function atualizarImagem(){
    imagem.src = imagens[indiceAtual];
}

function proximaImagem() {

    indiceAtual++;

    if (indiceAtual >= imagens.length) {
        indiceAtual = 0;
    }

    atualizarImagem();

}

function imagemAnterior() {

    indiceAtual--;

    if (indiceAtual < 0) {
        indiceAtual = imagens.length - 1;
    }

    atualizarImagem();

}

botaoProximo.addEventListener("click", proximaImagem);

botaoAnterior.addEventListener("click", imagemAnterior);

setInterval(proximaImagem, 6000);