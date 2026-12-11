// 1. Cada rota (o que vem depois do # na URL) aponta para o arquivo
//    que contém o corpo daquela página.
const rotas = {
    "#/": "paginas/inicio.html",
    "#/expositores": "paginas/expositores.html",
    "#/sobre": "paginas/sobre.html",
    "#/alimentacao": "paginas/alimentacao.html",
    "#/expositor/francisca-lima": "paginas/expositor-francisca-lima.html",
    "#/expositor/jose-antonio": "paginas/expositor-jose-antonio.html",
    "#/expositor/maria-das-gracas": "paginas/expositor-maria-das-gracas.html"
};

// 2. Elementos que o script vai usar.
const app = document.querySelector("#app");
const linksDoMenu = document.querySelectorAll(".menu a");

// 3. Busca o arquivo da página atual e escreve o conteúdo no <main>.
//    "async/await" faz o código esperar o arquivo chegar antes de continuar.
async function mostrarPagina() {
    const rota = rotas[location.hash] ? location.hash : "#/"; // rota desconhecida = início

    try {
        const resposta = await fetch(rotas[rota]);
        if (!resposta.ok) throw new Error("Arquivo não encontrado");
        app.innerHTML = await resposta.text();
    } catch (erro) {
        app.innerHTML = `
            <section class="secao container">
                <h1>Não foi possível carregar a página</h1>
                <p>Se você abriu o index.html direto do computador, use um servidor local (por exemplo, a extensão Live Server do VS Code).</p>
            </section>`;
    }

    marcarMenuAtivo(rota);
    window.scrollTo(0, 0);
}

// 4. Sublinha no menu o link da página atual.
//    Os perfis de expositor contam como parte de "Expositores".
function marcarMenuAtivo(rota) {
    const secao = rota.startsWith("#/expositor/") ? "#/expositores" : rota;
    linksDoMenu.forEach(link => {
        if (link.getAttribute("href") === secao) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

// 5. Botões "Compartilhar". Os botões nascem dentro das páginas carregadas,
//    então ouvimos o clique no <main> (que sempre existe) e checamos quem foi clicado.
app.addEventListener("click", async (evento) => {
    const botao = evento.target.closest("[data-compartilhar]");
    if (!botao) return;

    if (navigator.share) {
        await navigator.share({ title: document.title, url: location.href });
    } else {
        await navigator.clipboard.writeText(location.href);
        botao.lastChild.textContent = " Link copiado!";
    }
});

// 6. Executa quando o # muda E uma vez ao abrir a página.
window.addEventListener("hashchange", mostrarPagina);
mostrarPagina();
