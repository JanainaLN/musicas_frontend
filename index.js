const urlBackend = "[https://musicasbackend-sljm6s1io-janaina-santos-projects.vercel.app](https://musicasbackend-sljm6s1io-janaina-santos-projects.vercel.app)"

const listaMusicas = document.getElementById("listaMusicas")

async function buscarMusicas(){
    const resposta = await fetch(urlBackend)
    const musicas = await resposta.json() 
    
    listaMusicas.innerHTML = ""

    musicas.forEach((musica) => {
        listaMusicas.innerHTML += `
            <article class="musica">
                <h2>${musica.titulo}</h2>
                <p class="artista">${musica.artista}</p>
                <p class="detalhes">${musica.genero} | ${musica.ano} | ${musica.duracao} min</p>
                <div class="acoes">
                    <a class="editar" href="editar.html?id=${musica.id}">Editar</a>
                    <button class="apagar" onclick="apagarMusica(${musica.id})">Apagar</button>
                </div>
            </article>
        `
    })
}

buscarMusicas()

async function apagarMusica(id) {
    const confirmou = confirm("Tem certeza que quer apagar essa música?");
    if (!confirmou) return;

    try {
        const resposta = await fetch(`${urlBackend}/apagar/${id}`, {
            method: "DELETE"
        });
        
        const resultado = await resposta.json();
        alert(resultado.mensagem || "Operação realizada com sucesso!");
        
        window.location.reload();
    } catch (erro) {
        console.error("Erro ao apagar a música:", erro);
        alert("Não foi possível conectar ao servidor para apagar a música.");
    }
}

buscarMusicas()