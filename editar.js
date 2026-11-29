const urlBackend = "[https://musicasbackend-sljm6s1io-janaina-santos-projects.vercel.app](https://musicasbackend-sljm6s1io-janaina-santos-projects.vercel.app)"

const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");

const inputTitulo = document.getElementById("titulo");
const inputArtista = document.getElementById("artista");
const inputGenero = document.getElementById("genero");
const inputAno = document.getElementById("ano");
const inputDuracao = document.getElementById("duracao");
const botaoSalvar = document.getElementById("botaoSalvar");

async function buscarMusica() {
    const resposta = await fetch(`${urlBackend}/musica/${id}`);
    const musica = await resposta.json();

    inputTitulo.value = musica.titulo;
    inputArtista.value = musica.artista;
    inputGenero.value = musica.genero;
    inputAno.value = musica.ano;
    inputDuracao.value = musica.duracao;
}

buscarMusica();

async function salvarAlteracoes() {
    const dadosAtualizados = {
        titulo: inputTitulo.value,
        artista: inputArtista.value,
        genero: inputGenero.value,
        ano: inputAno.value,
        duracao: inputDuracao.value
    };

    const resposta = await fetch(`${urlBackend}/editar/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dadosAtualizados)
    });

    const resultado = await resposta.json();
    alert(resultado.mensagem);

    window.location.href = "index.html";
}

botaoSalvar.addEventListener("click", (e) => {
    e.preventDefault();
    salvarAlteracoes();
});