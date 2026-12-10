let produtosCatalogo = {

    celulares: [
        ['smartphone samsung', 'smartphone samsung galaxy s24', '256GB storage', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTmYN4tsMTpI7m0om-m77FhntCkcPT-hiyai1YFjijRw&s', 4599.00],
        ['smartphone apple', 'smartphone apple iphone 15', '128GB storage', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Jm_h1RdO2pXtr_XYCG_V0AxvdXbFSQ0_DnABKErTeQ&s=10', 5299.00],
        ['smartphone xiaomi', 'smartphone xiaomi redmi note 13', '256GB storage', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxfkb5d-KScZJ62PYi2yHa4rI9T1VANAyJaZEixpEk7w&s=10', 1699.00],
        ['smartphone motorola', 'smartphone motorola edge 50', '256GB storage', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtrubSpbdvjqD7CP-2t-eP1piAWVUPKv2IFPX5Thutqg&s=10', 3299.00],
    ],

    roteador: [
        ['roteador wi-fi', 'roteador tp-link archer ax55', 'Wi-Fi 6', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1NCU_uDljjw8BoN-GdEvOK11t2ZhAz8CB5JdCtn1EBA&s', 450.00],
    ],

    monitor: [
        ['monitor gamer', 'monitor gamer lg ultragear 27', '144Hz IPS', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw7BFPTK6WYI0qhGRUHqfyYTSBo-YdMqvATqIz5J6-xg&s=10', 1399.00],
    ],
            
    armazenamento: [         
        ['ssd externo', 'ssd externo kingston xs1000', '1TB SSD', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS635Pkw9OghzGiPBKKorSxfz4hSGTekECxhVf5WYGHDg&s=10', 499.00],
    ],

    computador: [
        ['notebook dell 14', 'notebook dell inspiron 14', '500GB SSD', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf7-BzT6uFLKiPTUcuSXUvoblUXQGc2TcdJevuk518Sw&s=10', 4599.00],
        ['notebook dell 17', 'notebook dell inspiron 17', '500GB SSD', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2G6pn38y4KJiO0x62gx9kRbrID-G7XrcTdv1umnyIzg&s=10', 6299.00],
        ['notebook dell 14', 'notebook dell latitude 3440', '500GB SSD', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ8hRl77oLiXy9Mmeyy3DnCnRbxPs4q1GnfFuWCfpfyQ&s=10', 3989.00],
        ['notebook dell 14', 'notebook dell vostro 14', '500GB SSD', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDZu31nvBNhrO3EVqR2DkoxiK7QoRTidd1ElCRe10ZDA&s=10', 3149.00]
    ],
};


const containerProdutos = document.createElement('div');
containerProdutos.id = 'container-produtos';

let listaProdutosCoisas = [];

let tagsHtml = ['span', 'h3', 'p', 'img', 'strong']; 

Object.keys(produtosCatalogo).forEach(categoria => {
    produtosCatalogo[categoria].forEach(produto => {
        const cardProduto = document.createElement('div');
        cardProduto.className = 'card-produto';

        produto.forEach((valorItem, index) => {
            const elementoCriado = document.createElement(tagsHtml[index]);

            if (tagsHtml[index] === 'img') {
                elementoCriado.src = valorItem;
                elementoCriado.width = 150;
            } else if (index === 4) {
                elementoCriado.textContent = new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                }).format(valorItem);
            } else {
                elementoCriado.textContent = valorItem;
            }
            cardProduto.appendChild(elementoCriado);
        });

        const botaoAdicionar = document.createElement('button');
        botaoAdicionar.textContent = 'Adicionar ao Carrinho';
        botaoAdicionar.className = 'botao-adicionar';
        
        const nomeProduto = produto[1];
        const precoProduto = produto[4];

        botaoAdicionar.addEventListener('click', () => {
            adicionarAoCarrinho(nomeProduto, precoProduto);
        });
        
        cardProduto.appendChild(botaoAdicionar);

        containerProdutos.appendChild(cardProduto);
                
        listaProdutosCoisas.push({ 
            dados: produto, 
            elementoHtml: cardProduto, 
            categoria: categoria
        });
    });
});

document.body.appendChild(containerProdutos);

const inputoPesquisa = document.getElementById('input-pesquisa');

//'imputo pequisa' pesquisa tanto por nome quanto categoria, acredito ser algo á mais.

const mensagemVazia = document.createElement('p');
mensagemVazia.textContent = 'Nenhum produto encontrado.';
mensagemVazia.style.display = 'none';
mensagemVazia.id = 'mensagem-nenhum-produto';
containerProdutos.appendChild(mensagemVazia);

if (inputoPesquisa) {
    inputoPesquisa.addEventListener('input', () => {
        const termoBusca = inputoPesquisa.value.toLowerCase().trim();
        let produtosVisiveis = 0;

        listaProdutosCoisas.forEach(item => {
            const nomeProduto = item.dados[1].toLowerCase();
            const categoriaProduto = item.categoria.toLowerCase();
            
            if (nomeProduto.includes(termoBusca) || categoriaProduto.includes(termoBusca)) {
                item.elementoHtml.style.display = '';
                produtosVisiveis++;
            }else {
                item.elementoHtml.style.display = 'none';
            }
        });

        if (produtosVisiveis === 0) { 
            mensagemVazia.style.display = 'block';
        } else { mensagemVazia.style.display = 'none'; }

    });
}

//carrinho de compras, achei melhor nao fazer com o localstorage

let carrinho = [];

const botaoCarrinhoTopo = document.getElementById('botao-carrinho-topo');
const abaCarrinho = document.getElementById('aba-carrinho');
const fecharCarrinho = document.getElementById('fechar-carrinho');
const itensCarrinhoContainer = document.getElementById('itens-carrinho');
const valorTotalCarrinho = document.getElementById('valor-total-carrinho');
const contadorCarrinho = document.getElementById('contador-carrinho');

if (botaoCarrinhoTopo) {
    botaoCarrinhoTopo.addEventListener('click', () => {
        abaCarrinho.style.display = 'block';
    });
}

if (fecharCarrinho) {
    fecharCarrinho.addEventListener('click', () => {
        abaCarrinho.style.display = 'none';
    });
}

function atualizarCarrinho() {
    itensCarrinhoContainer.innerHTML = '';
    let totalGeral = 0;
    let quantidadeTotalItens = 0;

    carrinho.forEach((item, index) => {
        quantidadeTotalItens += item.quantidade;
        let subtotal = item.preco * item.quantidade;
        totalGeral += subtotal;

        const divItem = document.createElement('div');
        divItem.innerHTML = `
            <p><b>${item.nome}</b></p>
            <p>Qtd: ${item.quantidade} x R$ ${item.preco.toFixed(2)}</p>
            <hr>
        `;
        itensCarrinhoContainer.appendChild(divItem);
    });

    valorTotalCarrinho.textContent = `R$ ${totalGeral.toFixed(2)}`;
    contadorCarrinho.textContent = quantidadeTotalItens;
}

function adicionarAoCarrinho(produtoNome, produtoPreco) {
    const itemExistente = carrinho.find(item => item.nome === produtoNome);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            nome: produtoNome,
            preco: produtoPreco,
            quantidade: 1
        });
    }

    atualizarCarrinho();
}

const elementoCarrossel = document.getElementById('carouselExampleInterval');
const botaoPlayPause = document.querySelector('.carousel-control-play-pause');
const indicadores = elementoCarrossel ? elementoCarrossel.querySelectorAll('.carousel-indicators button') : [];

if (elementoCarrossel && window.bootstrap) {
    const instanciaCarrossel = bootstrap.Carousel.getOrCreateInstance(elementoCarrossel, {
        ride: false,
        interval: false
    });

    let timerCarrossel = null;
    let pausado = false;

    function limparTimer() {
        if (timerCarrossel) {
            clearTimeout(timerCarrossel);
            timerCarrossel = null;
        }
    }

    function agendarProximoSlide() {
        limparTimer();
        if (pausado) return;

        const slideAtivo = elementoCarrossel.querySelector('.carousel-item.active');
        const tempoMs = Number(slideAtivo?.getAttribute('data-bs-interval')) || 2000;

        timerCarrossel = setTimeout(() => {
            if (!pausado) {
                instanciaCarrossel.next();
            }
        }, tempoMs);
    }

    elementoCarrossel.addEventListener('slid.bs.carousel', () => {
        agendarProximoSlide();
    });

    indicadores.forEach((btn) => {
        btn.addEventListener('click', () => {
            limparTimer();
            setTimeout(agendarProximoSlide, 100);
        });
    });

    if (botaoPlayPause) {
        botaoPlayPause.addEventListener('click', () => {
            if (pausado) {
                pausado = false;
                botaoPlayPause.setAttribute('aria-label', botaoPlayPause.dataset.bsPauseLabel || 'Pause');
                agendarProximoSlide();
            } else {
                pausado = true;
                limparTimer();
                botaoPlayPause.setAttribute('aria-label', botaoPlayPause.dataset.bsPlayLabel || 'Play');
            }
        });
    }

    agendarProximoSlide();
}
