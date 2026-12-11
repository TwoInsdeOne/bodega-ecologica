// 1. Cada "página" é um texto HTML guardado num objeto.
//    A chave é o que aparece depois do # na URL.
const paginas = {
    "#/": `
        
        <section class="hero">
            <img class="lg" src="bodega-logo.jpg" alt="Logo da Bodega Ecológica, selo de 10 anos">
            <h1>Bodega Ecológica de Quixadá</h1>
            <p>A Bodega Ecológica reúne agricultores e agricultoras familiares de Quixadá. Aqui você conhece quem planta e de onde vem o alimento.</p>
            <div class="row">
                <a class="btn" href="#/expositores">Conhecer os expositores</a>
            </div>
        </section>
        <div class="when">
            Toda [dia da semana], das [hora] às [hora]
        </div>
        <div class="grid t3">
            <a class="card" href="#/expositores">
                <div class="b">
                    <h3>Expositores</h3>
                        <p class="loc">Quem produz, de onde vem e como produz.</p>
                </div>
            </a>
            <a class="card" href="#/sobre">
                <div class="b">
                    <h3>Sobre a Bodega</h3>
                    <p class="loc">O que é, onde fica e quando funciona.</p>
                </div>
            </a>
            <a class="card" href="#/alimentacao">
                <div class="b">
                    <h3>Alimentação saudável</h3>
                    <p class="loc">Dicas simples para o dia a dia.</p>
                </div>
            </a>
        </div>
        <div class="row">
            <button class="btn sec" data-share="Catálogo da Bodega">
                Compartilhar
            </button>
        </div>
        
    `,
    "#/expositores": `
        <h1>Expositores</h1>
            <p>Toque em um expositor para conhecer sua história e seus produtos.</p>
        <div class="grid l3">
            <a class="card" href="#/expositor/francisca-lima">
                <svg class="ph" viewBox="0 0 400 300" role="img" aria-label="Foto de Francisca Lima (imagem de exemplo)">
                    <rect width="400" height="300" fill="#a65a3c"> </rect>
                    <circle cx="330" cy="60" r="70" fill="#fff" opacity=".15"> </circle>
                    <path d="M0 300V230c80-40 160-10 400-50v120z" fill="#000" opacity=".15"> </path>
                    <text x="200" y="175" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#fff" font-weight="700">FL</text>
                </svg>
                <div class="b">
                    <h3>Francisca Lima</h3>
                    <p class="loc">Comunidade Exemplo C, Quixadá</p>
                    <ul class="tags">
                        <li>Polpa de caju</li>
                        <li>Doce de goiaba</li>
                        <li>Geleia de umbu</li>
                    </ul>
                </div>
            </a>
            <a class="card" href="#/expositor/jose-antonio">
                <svg class="ph" viewBox="0 0 400 300" role="img" aria-label="Foto de José Antônio (imagem de exemplo)">
                    <rect width="400" height="300" fill="#c98a1d"> </rect>
                    <circle cx="330" cy="60" r="70" fill="#fff" opacity=".15"> </circle>
                    <path d="M0 300V230c80-40 160-10 400-50v120z" fill="#000" opacity=".15"> </path>
                    <text x="200" y="175" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#fff" font-weight="700">JA</text>
                </svg>
                <div class="b">
                    <h3>José Antônio</h3>
                    <p class="loc">Distrito Exemplo B, Quixadá</p>
                    <ul class="tags">
                        <li>Feijão</li>
                        <li>Milho</li>
                        <li>Macaxeira</li>
                    </ul>
                </div>
            </a>
            <a class="card" href="#/expositor/maria-das-gracas">
                <svg class="ph" viewBox="0 0 400 300" role="img" aria-label="Foto de Maria das Graças (imagem de exemplo)">
                    <rect width="400" height="300" fill="#8a3b3d"> </rect>
                    <circle cx="330" cy="60" r="70" fill="#fff" opacity=".15"> </circle>
                    <path d="M0 300V230c80-40 160-10 400-50v120z" fill="#000" opacity=".15"> </path>
                    <text x="200" y="175" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#fff" font-weight="700">Md</text>
                </svg>
                <div class="b">
                    <h3>Maria das Graças</h3>
                    <p class="loc">Comunidade Exemplo A, Quixadá</p>
                    <ul class="tags">
                        <li>Coentro</li>
                        <li>Alface</li>
                        <li>Acerola</li>
                    </ul>
                </div>
            </a>
        </div>
    `,
    "#/sobre": `
        <h1>Sobre a Bodega</h1>
        <div class="when">
            Toda [dia da semana], das [hora] às [hora]<br>
            <span style="font-weight:600">[Endereço oficial da Bodega], Quixadá, Ceará</span><br>
            <a href="https://www.google.com/maps/search/?api=1&amp;query=Quixad%C3%A1+CE" target="_blank" rel="noopener">Abrir no mapa</a>
        </div>
        <h2>O que é</h2>
        <p>A Bodega Ecológica de Quixadá é um empreendimento social do Sindicato dos Trabalhadores Rurais Agricultores e Agricultoras Familiares de Quixadá. Ela nasceu para dar à agricultura familiar um lugar próprio de encontro com quem consome, valorizando quem produz e o que é produzido com cuidado.</p><h2>Como funciona</h2><p>A feira reúne famílias agricultoras que levam sua produção e conversam diretamente com os clientes.</p>
        <h2>Nossos valores</h2>
        <div class="grid">
            <div class="card">
                <div class="b val">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="24" cy="24" r="24" fill="var(--g3)"> </circle>
                        <g transform="translate(0 0)">
                            <path d="M12 40V22M12 22c0-8 5-12 14-12 0 8-5 12-14 12zM12 30c0-6-3-9-9-9 0 6 3 9 9 9z" stroke="var(--g1)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"> </path>
                        </g>
                    </svg>
                    <div>
                        <h3>Agroecologia</h3>
                        <p style="margin:0">Agroecologia é produzir alimentos cuidando da terra, da água e das pessoas.</p>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="b val">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="24" cy="24" r="24" fill="var(--g3)"> </circle>
                        <g transform="translate(0 0)">
                            <path d="M8 28l10-10 6 6 14-14M30 10h8v8" stroke="var(--g1)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"> </path>
                        </g>
                    </svg>
                    <div>
                        <h3>Economia solidária</h3>
                        <p style="margin:0">É trabalhar e comercializar em conjunto, com decisões tomadas por quem produz.</p>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="b val">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="24" cy="24" r="24" fill="var(--g3)"> </circle>
                        <g transform="translate(0 0)">
                            <path d="M24 6a8 8 0 100 16 8 8 0 000-16zM24 22v20M16 34h16" stroke="var(--g1)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"> </path>
                        </g>
                    </svg>
                    <div>
                        <h3>Empoderamento feminino</h3>
                        <p style="margin:0">As mulheres agricultoras têm voz, renda e lugar de destaque no que a Bodega faz.</p>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="b val">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="24" cy="24" r="24" fill="var(--g3)"> </circle>
                        <g transform="translate(0 0)">
                            <path d="M24 6c8 8 12 14 12 20a12 12 0 01-24 0c0-6 4-12 12-20z" stroke="var(--g1)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"> </path>
                        </g>
                    </svg>
                    <div>
                        <h3>Cuidado com o meio ambiente</h3>
                        <p style="margin:0">Produzir sem agrotóxico, guardar a água da chuva e preservar as sementes crioulas.</p>
                    </div>
                </div>
            </div>
        </div>
    `,
    "#/alimentacao": `
        <h1>Alimentação saudável</h1>
        <p>Orientações gerais para cuidar da alimentação da família. Elas não substituem a conversa com um profissional de saúde.</p>
        <div class="grid">
            <div class="card">
                <div class="b">
                    <h3>Prefira alimentos frescos</h3>
                    <p>Frutas, verduras, legumes, feijão e raízes são a base de uma boa alimentação. Quanto menos processado, melhor.</p>
                    <p class="src" style="margin:0">Fonte: Guia Alimentar para a População Brasileira (Ministério da Saúde)</p>
                </div>
            </div>
            <div class="card">
                <div class="b">
                    <h3>Coma com calma e em companhia</h3>
                    <p>Sentar à mesa, sem pressa e com a família ou os amigos, ajuda a comer melhor e a aproveitar mais a refeição.</p>
                    <p class="src" style="margin:0">Fonte: Guia Alimentar para a População Brasileira (Ministério da Saúde)</p>
                </div>
            </div>
            <div class="card">
                <div class="b">
                    <h3>Lave bem o que vem da horta</h3>
                    <p>Lave folhas, frutas e legumes em água corrente antes de comer. Guarde cada alimento no lugar certo para durar mais.</p>
                    <p class="src" style="margin:0">Fonte: Orientação geral de segurança alimentar</p>
                </div>
            </div>
        </div>
    `,
    "#/expositor/francisca-lima":`
        <a class="back" href="#/expositores">
            ← Voltar para expositores
        </a>
        <div class="perfil">
            <div style="border-radius:16px;overflow:hidden">
                <svg class="ph" viewBox="0 0 400 300" role="img" aria-label="Foto de Francisca Lima (imagem de exemplo)">
                    <rect width="400" height="300" fill="#a65a3c"> </rect>
                    <circle cx="330" cy="60" r="70" fill="#fff" opacity=".15"> </circle>
                    <path d="M0 300V230c80-40 160-10 400-50v120z" fill="#000" opacity=".15"> </path>
                    <text x="200" y="175" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#fff" font-weight="700">FL</text>
                </svg>
            </div>
            <div>
                <h1>Francisca Lima</h1>
                <p class="loc">Comunidade Exemplo C, Quixadá</p><p>Transforma frutas da própria roça em polpas, doces e geleias.</p>
                <h2>Produtos</h2>
                <ul class="tags">
                    <li>Polpa de caju</li>
                    <li>Doce de goiaba</li>
                    <li>Geleia de umbu</li>
                    <li>Mel</li>
                </ul>
                <h2 style="margin-top:1.25rem">Como produz</h2>
                <p>Feito em casa, com frutas da estação e sem conservantes.</p>
                <h2>História</h2>
                <p>Começou vendendo para vizinhos e hoje leva suas polpas à Bodega.</p>
                <div class="row">
                    <a class="btn" href="https://www.instagram.com/bodegaecologicadequixada" target="_blank" rel="noopener">Falar com a Bodega</a>
                    <button class="btn sec" data-share="Francisca Lima">Compartilhar</button>
                </div>
            </div>
        </div>
    `,
    "#/expositor/jose-antonio":`
    
    `,
    "#/expositor/maria-das-gracas":`
    
    `

};

// 2. Pegamos o lugar onde o conteúdo vai aparecer.
const app = document.querySelector("#app");

// 3. Função que descobre qual página mostrar e escreve no <main>.
function mostrarPagina() {
    const rota = location.hash || "#/";          // sem # na URL = início
    app.innerHTML = paginas[rota] || paginas["#/"]; // rota desconhecida = início
}

// 4. Executa quando o # muda E uma vez ao abrir a página.
window.addEventListener("hashchange", mostrarPagina);
mostrarPagina();