const gif = document.getElementById("gif")
const texto = document.getElementById("texto")

const frasesSim = [
    { img: "medias/ainda-bem.gif", frase:"Acho que eu vou chorar!"},
    { img: "medias/crystal-amaru.gif", frase:"Eu vou te fazer muito feliz!💖"},
    { img: "medias/heart-anime.gif", frase:"Obaaa, EU TE AMOOO!! 💖"}
];

const frasesNao = [
    { img: "medias/mocha-cry.gif", frase:"VOCÊ AMA SIM!!"},
    { img: "medias/mocha-cry.gif", frase:"PODE PARAR AI!!"},
    { img: "medias/mocha-cry.gif", frase:"PENSE BEM, VC ME AMA?"}
];

function mostrar(lista){
    let item = lista[Math.floor(Math.random() * lista.length)];
    gif.src = item.img;
    texto.innerText = item.frase;
};

document.getElementById("sim").addEventListener("click", ()=> mostrar(frasesSim));
document.getElementById("nao").addEventListener("click", ()=> mostrar(frasesNao));