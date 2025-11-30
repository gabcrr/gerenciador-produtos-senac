const URL_API = 'http://localhost:8080/api/produtos';
let idProdutoExclusao = null;

const telaLista = document.getElementById('tela-lista');
const telaFormulario = document.getElementById('tela-formulario');
const listaContainer = document.getElementById('lista-produtos');
const alertaContainer = document.getElementById('alerta-container');
const modalBackdrop = document.getElementById('modal-backdrop');
const formProduto = document.getElementById('form-produto');

const inpId = document.getElementById('prod-id');
const inpNome = document.getElementById('prod-nome');
const inpFabricante = document.getElementById('prod-fabricante');
const inpPreco = document.getElementById('prod-preco');
const inpQuantidade = document.getElementById('prod-quantidade');
const inpDescricao = document.getElementById('prod-descricao');

document.addEventListener('DOMContentLoaded', () => {
    modalBackdrop.style.display = 'none';
    buscarProdutos();
});

async function buscarProdutos() {
    try {
        const response = await fetch(URL_API);
        if (!response.ok) throw new Error('Falha na conexão');
        const dados = await response.json();
        renderizarLista(dados);
    } catch (erro) {
        mostrarAviso('Não foi possível conectar ao servidor.', 'danger');
    }
}

async function salvarProduto(evento) {
    evento.preventDefault();

    const produto = {
        id: inpId.value ? parseInt(inpId.value) : null,
        nome: inpNome.value.trim(),
        fabricante: inpFabricante.value.trim(),
        preco: parseFloat(inpPreco.value),
        quantidade: Number(inpQuantidade.value),
        descricao: inpDescricao.value
    };

    if (!produto.nome || !produto.fabricante) {
        return mostrarAviso('Por favor, preencha o Nome e o Fabricante.', 'warning');
    }
    if (!produto.preco || produto.preco <= 0) {
        return mostrarAviso('O preço deve ser maior que zero.', 'warning');
    }
    if (!Number.isInteger(produto.quantidade) || produto.quantidade <= 0) {
        return mostrarAviso('A quantidade deve ser um número inteiro positivo.', 'warning');
    }
    if (!produto.descricao || produto.descricao.trim().length < 10) {
        return mostrarAviso('A descrição deve ter no mínimo 10 caracteres.', 'warning');
    }

    try {
        const metodo = produto.id ? 'PUT' : 'POST';
        const url = produto.id ? `${URL_API}/${produto.id}` : URL_API;

        const response = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(produto)
        });

        if (!response.ok) throw new Error('Erro na API');

        mostrarAviso(produto.id ? 'Produto atualizado com sucesso!' : 'Produto cadastrado com sucesso!', 'success');
        
        await buscarProdutos();
        
        setTimeout(() => {
            mostrarTelaLista();
            limparAviso();
        }, 1500);

    } catch (erro) {
        mostrarAviso('Erro ao salvar. Verifique a API.', 'danger');
    }
}

async function confirmarExclusao() {
    if (!idProdutoExclusao) return;

    try {
        const response = await fetch(`${URL_API}/${idProdutoExclusao}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Erro ao excluir');

        mostrarAviso(`Produto ID ${idProdutoExclusao} removido.`, 'success');
        fecharModal();
        buscarProdutos();

        setTimeout(() => limparAviso(), 3000);
    } catch (erro) {
        mostrarAviso('Erro ao excluir.', 'danger');
    }
}

function renderizarLista(produtos) {
    listaContainer.innerHTML = '';

    if (produtos.length === 0) {
        document.getElementById('msg-vazio').classList.remove('d-none');
        return;
    } else {
        document.getElementById('msg-vazio').classList.add('d-none');
    }

    produtos.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'col-12 col-md-6 col-lg-4';

        const badgeEstoque = prod.quantidade <= 3 
            ? '<span class="badge bg-warning text-dark">Baixo Estoque</span>' 
            : '';

        const nomeSeguro = prod.nome.replace(/'/g, "\\'");

        const produtoString = JSON.stringify(prod).replace(/"/g, '&quot;');

        card.innerHTML = `
            <div class="card h-100 border-0 shadow-sm rounded-4 card-produto">
                <div class="card-body p-4 d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="card-title fw-bold text-dark mb-0">${prod.nome}</h5>
                        ${badgeEstoque}
                    </div>
                    <h6 class="text-uppercase text-success fw-bold small mb-3">${prod.fabricante}</h6>
                    
                    <div class="bg-light p-3 rounded-3 mb-3">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <small class="text-muted d-block text-uppercase label-valor">Valor</small>
                                <span class="fw-bold fs-5">R$ ${Number(prod.preco).toFixed(2)}</span>
                            </div>
                            <div class="text-end border-start ps-3">
                                <small class="text-muted d-block text-uppercase label-qtd">Qtd.</small>
                                <span class="fw-bold fs-5">${prod.quantidade}</span>
                            </div>
                        </div>
                    </div>
                    
                    <p class="text-secondary small flex-grow-1">${prod.descricao}</p>

                    <div class="d-flex gap-2 mt-3 pt-3 border-top">
                        <button class="btn btn-outline-primary btn-sm flex-grow-1 rounded-3" 
                            onclick="prepararEdicao(${produtoString})">
                            Editar
                        </button>
                        <button class="btn btn-outline-danger btn-sm flex-grow-1 rounded-3" 
                            onclick="abrirModal(${prod.id}, '${nomeSeguro}')">
                            Excluir
                        </button>
                    </div>
                </div>
            </div>
        `;
        listaContainer.appendChild(card);
    });
}

function abrirFormulario() {
    inpId.value = '';
    inpNome.value = '';
    inpFabricante.value = '';
    inpPreco.value = '';
    inpQuantidade.value = '';
    inpDescricao.value = '';
    
    document.getElementById('titulo-formulario').textContent = 'Cadastrar Produto';
    limparAviso();
    alternarTelas('formulario');
}

function prepararEdicao(produto) {
    inpId.value = produto.id;
    inpNome.value = produto.nome;
    inpFabricante.value = produto.fabricante;
    inpPreco.value = produto.preco;
    inpQuantidade.value = produto.quantidade;
    inpDescricao.value = produto.descricao;

    document.getElementById('titulo-formulario').textContent = 'Editar Produto';
    limparAviso();
    alternarTelas('formulario');
}

function mostrarTelaLista() {
    alternarTelas('lista');
    limparAviso();
}

function alternarTelas(tela) {
    if (tela === 'lista') {
        telaLista.classList.remove('d-none');
        telaFormulario.classList.add('d-none');
    } else {
        telaLista.classList.add('d-none');
        telaFormulario.classList.remove('d-none');
    }
}

function mostrarAviso(texto, tipo) {
    alertaContainer.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show shadow-sm border-0 mb-4 rounded-3" role="alert">
            <strong>${tipo === 'success' ? 'Sucesso!' : 'Atenção:'}</strong> ${texto}
            <button type="button" class="btn-close" onclick="limparAviso()"></button>
        </div>
    `;
}

function limparAviso() {
    alertaContainer.innerHTML = '';
}

function abrirModal(id, nome) {
    idProdutoExclusao = id;
    document.getElementById('modal-id-display').textContent = id;
    document.getElementById('modal-nome-display').textContent = nome;
    modalBackdrop.style.display = 'flex'; // Usamos flex para centralizar
}

function fecharModal() {
    idProdutoExclusao = null;
    modalBackdrop.style.display = 'none';
}

formProduto.addEventListener('submit', salvarProduto);
