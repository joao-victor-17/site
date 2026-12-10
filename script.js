const containerPai = document.getElementById('content');

const chuteiras = [
    {
        id: 'nike-mercurial-zoom-vapor-16',
        nome: 'Chuteira Nike Mercurial Zoom Vapor 16',
        descricao: 'É o modelo focado em máxima velocidade da Nike, trazendo unidade Air Zoom e cabedal em Flyknit ou NikeSkin.',
        preco: 'R$ 699,90',
        imagem: './assets/zoom16.jpg',
        alt: 'Chuteira Nike Mercurial Zoom Vapor 16 azul'
    },
    {
        id: 'puma-future-ultimate',
        nome: 'Chuteira Puma Future Ultimate FG "Eclipse Pack"',
        descricao: 'Cabedal FUZIONFIT360 completamente redesenhado com tecnologia PWRTAPE, que ajuda a criar um ajuste único e bloqueio seguro mesmo em alta velocidade.',
        preco: 'R$ 599,90',
        imagem: './assets/puma2.webp',
        alt: 'Chuteira Puma Future Ultimate FG preta'
    },
    {
        id: 'adidas-x-speedflow',
        nome: 'Chuteira Adidas X Speedflow',
        descricao: 'Desenvolvida para jogadores que buscam velocidade e agilidade, a Adidas X Speedflow é a escolha perfeita.',
        preco: 'R$ 499,90',
        imagem: './assets/adildas2.webp',
        alt: 'Chuteira Adidas X Speedflow azul e rosa'
    }
];

chuteiras.forEach((item) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <article class="produto">
            <div class="foto"><img src="${item.imagem}" alt="${item.alt}"></div>
            <div class="corpo">
                <h3 id="${item.id}">${item.nome}</h3>
                <p class="descricao">${item.descricao}</p>
                <p class="preco">${item.preco}</p>
                <div class="acoes">
                    <button class="button" data-id="${item.id}">Comprar agora</button>
                    <button class="button" data-id="${item.id}">Adicionar ao carrinho</button>
                </div>
            </div>
        </article>`);
});