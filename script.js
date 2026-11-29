
// CONTADOR DE DIAS

const nascimento = new Date(2026, 4, 22);

function atualizarContador() {
    const hoje = new Date();

    const dataHoje = new Date(
        hoje.getFullYear(),
        hoje.getMonth(),
        hoje.getDate()
    );

    const diferenca = dataHoje - nascimento;

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    document.getElementById("dias").textContent =
        dias >= 0 ? `${dias} dias` : "Em breve ♡";
}

atualizarContador();


// MÚSICA

const musica = document.getElementById("musica");
const botaoMusica = document.getElementById("botaoMusica");

botaoMusica.addEventListener("click", async () => {

    if (musica.paused) {
        try {
            await musica.play();
            botaoMusica.textContent = "♫ Pausar nossa música";
        } catch (erro) {
            botaoMusica.textContent = "Não foi possível reproduzir";
        }
    } else {
        musica.pause();
        botaoMusica.textContent = "♫ Tocar nossa música";
    }

});

musica.addEventListener("ended", () => {
    botaoMusica.textContent = "♫ Tocar nossa música";
});


// GALERIA AMPLIADA

const imagens = document.querySelectorAll(".galeria img");
const modal = document.getElementById("modal");
const imagemAmpliada = document.getElementById("imagemAmpliada");
const fecharModal = document.getElementById("fecharModal");

imagens.forEach((imagem) => {

    imagem.addEventListener("click", () => {

        imagemAmpliada.src = imagem.src;
        imagemAmpliada.alt = imagem.alt;

        modal.classList.add("ativo");
        document.body.style.overflow = "hidden";

    });

});

function fecharGaleria() {

    modal.classList.remove("ativo");
    imagemAmpliada.src = "";
    document.body.style.overflow = "";

}

fecharModal.addEventListener("click", fecharGaleria);

modal.addEventListener("click", (evento) => {

    if (evento.target === modal) {
        fecharGaleria();
    }

});

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {
        fecharGaleria();
    }

});
