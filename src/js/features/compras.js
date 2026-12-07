import {salvarCompras, carregarCompras, salvarMercados, carregarMercados} from '../services/storage.js';


const abrirNovaCompraBtn = document.getElementById("abrir-nova-compra");
const novaCompraDialog = document.getElementById("dialog-nova-compra");
const cancelarNovaCompra = document.getElementById("cancelar-nova-compra");
const fecharJanelaNovaCompra = document.getElementById("fechar-nova-compra");

const formCompra = document.getElementById("form-compra");
const nomeCompraInput = document.getElementById("compra-nome");

const listaCompras = document.getElementById("lista-compras");
const comprasVazio = document.getElementById("compras-vazio");
const totalCompras = document.getElementById("total-compras");

const resumoCompras = document.getElementById("resumo-compras");
const resumoRascunho = document.getElementById("resumo-rascunhos");
const resumoFinalizadas = document.getElementById("resumo-finalizadas");

const excluirCompraDialog = document.getElementById("dialog-excluir-compra");
const fecharExclusaoCompra = document.getElementById("fechar-exclusao-compra");
const cancelarExclusaoCompra = document.getElementById("cancelar-exclusao-compra");

const editarCompraDialog = document.getElementById("dialog-editar-compra");
const fecharEdicaoCompra = document.getElementById("fechar-edicao-compra");
const cancelarEdicaoCompra = document.getElementById("cancelar-edicao-compra");
const editarCompraNome = document.getElementById("editar-compra-nome");

const listaMercadosDisponiveis = document.getElementById("mercados-disponiveis");
const contadorMercados = document.getElementById("contador-mercados-selecionados");

const formSelecionarMercados = document.getElementById("form-selecionar-mercados");
const mensagem = document.getElementById('mensagem-selecao-mercados');

const formProdutosCompra = document.getElementById("form-produto-compra");
const nomeProdutoInput = document.getElementById("produto-compra-nome");
const quantidadeInput = document.getElementById("produto-compra-quantidade");

const listaProdutosCompra = document.getElementById("lista-produtos-compra");

const editarProdutoDialog = document.getElementById("dialog-editar-produto-compra");
const editarNomeProduto = document.getElementById("editar-produto-compra-nome");
const editarQuantidadeProduto = document.getElementById("editar-produto-compra-quantidade");
const cancelarEdicaoProduto = document.getElementById("cancelar-edicao-produto-compra");
const fecharEdicaoProduto = document.getElementById("fechar-edicao-produto-compra");

const excluirProdutoDialog = document.getElementById("dialog-excluir-produto-compra");
const cancelarExclusaoProduto = document.getElementById("cancelar-exclusao-produto-compra");
const fecharExclusaoProduto = document.getElementById("fechar-exclusao-produto-compra");
const confirmarExclusaoProduto = document.getElementById("confirmar-exclusao-produto-compra");

const registrarPrecosBtn = document.getElementById("abrir-registro-precos");
const nomeCompraRegistroPrecos = document.getElementById("nome-compra-registro-precos");

const listaMercadosRegistroPreco = document.getElementById("mercados-registro-precos");
const nomeMercadoRegistroPrecos = document.getElementById("nome-mercado-registro-precos");
const contadorPrecosRegistro = document.getElementById("contador-precos-registro");
const barraProgresso = document.getElementById("progresso-precos-registro");

const listaPrecoProdutos = document.getElementById("lista-precos-produtos");

const modeloPrecoProduto = document.getElementById("modelo-preco-produto");

const formRegistroPrecos = document.getElementById("form-registro-precos");
const mensagemRegistroPrecos = document.getElementById("mensagem-registro-precos");

const abrirComparacao = document.getElementById("abrir-comparacao");
const nomeComparacao = document.getElementById("nome-compra-comparacao");
const listaComparacao = document.getElementById("lista-comparacao");

const finalizarCompraBtn = document.getElementById("finalizar-compra");

let compras = carregarCompras();

let editingCompraId = null;
let deletingCompraId = null;

let compraAtualId = null;
let mercadoAtualId = null;
let precosNaoSalvos = false;

let editingProdutoId = null;
let deletingProdutoId = null;

formCompra.addEventListener('submit', (e) => {
    e.preventDefault();
    adicionarCompra();
});

abrirNovaCompraBtn.addEventListener('click', (e) => {
    e.preventDefault();
    novaCompraDialog.showModal();
});

cancelarNovaCompra.addEventListener('click', (e) => {
    e.preventDefault();
    novaCompraDialog.close();
    nomeCompraInput.value = '';
});

fecharJanelaNovaCompra.addEventListener('click', (e) => {
    e.preventDefault();
    novaCompraDialog.close();
    nomeCompraInput.value = '';
});

listaCompras.addEventListener('click', (e) => {
    const btn = e.target.closest('button');

    if(!btn) return;

    const id = btn.dataset.id;

    if(btn.classList.contains('excluir-compra')){
        excluirCompraDialog.showModal();
        deletingCompraId = id;       
    }

    if(btn.classList.contains('editar-compra')){
        editingCompraId = id;
        abrirEditarCompra(editingCompraId);
    }

    if(btn.classList.contains('continuar-compra')){
        compraAtualId = id;
        window.location.hash = "montagem-compra";

        mensagem.textContent = "";
        mensagem.classList.remove('feedback-sucesso');
        mensagem.classList.remove('feedback-error');

        const nomeCompraMontagem = document.getElementById("nome-compra-montagem");
        nomeCompraMontagem.textContent = compras.find((c) => c.id === compraAtualId).nome;

        renderizarMercadosDisponiveis();
        renderizarProdutosCompra();
    }
});

listaMercadosDisponiveis.addEventListener('change', (e) => {

    const ids = obterMercadosSelecionados();

    if(ids.length > 4){
        e.target.checked = false;
    }

    atualizarEstadoMercado();

    const mensagem = document.getElementById('mensagem-selecao-mercados');
    mensagem.textContent = '';
    mensagem.classList.remove('feedback-sucesso');
    mensagem.classList.remove('feedback-error');
});

fecharExclusaoCompra.addEventListener('click', (e) => {
    e.preventDefault();
    excluirCompraDialog.close();
    deletingCompraId = null;
});

cancelarExclusaoCompra.addEventListener('click', (e) => {
    e.preventDefault();
    excluirCompraDialog.close();
    deletingCompraId = null;
});

fecharEdicaoCompra.addEventListener('click', (e) => {
    e.preventDefault();
    editarCompraDialog.close();
    editingCompraId = null;
});

cancelarEdicaoCompra.addEventListener('click', (e) => {
    e.preventDefault();
    editarCompraDialog.close();
    editingCompraId = null;
});


excluirCompraDialog.addEventListener('submit', (e) => {
    e.preventDefault();
    excluirCompra(deletingCompraId);
    excluirCompraDialog.close();
    deletingCompraId = null;
});

editarCompraDialog.addEventListener('submit', (e) => {
    e.preventDefault();

    const editingCompra = compras.find((c) => c.id === editingCompraId);
    
    const novoNome = editarCompraNome.value.trim().toUpperCase();

    if(novoNome !== ""){
        editingCompra.nome = novoNome;
        salvarCompras(compras);
        renderizarCompras();
        atualizarContadoresCompras();
        editarCompraDialog.close();
        editingCompraId = null;
    }
});

formSelecionarMercados.addEventListener('submit', (e) => {
    e.preventDefault();

    const idCompra = compraAtualId;

    const compra = compras.find((c) => c.id === idCompra);
    const ids = obterMercadosSelecionados();

    if(ids.length >= 1 && ids.length <= 4){
        compra.mercadosIds = ids;
        salvarCompras(compras);
        renderizarCompras();

        mensagem.classList.remove('feedback-error');
        mensagem.classList.add('feedback-sucesso');
        mensagem.textContent = 'Mercados salvos com sucesso!';
    } else {
        mensagem.classList.remove('feedback-sucesso');
        mensagem.classList.add('feedback-error');
        mensagem.textContent = 'Selecione pelo menos um mercado antes de salvar!'
    }
});

formProdutosCompra.addEventListener('submit', (e) =>{
    e.preventDefault();

    adicionarProdutosCompra();

});

listaProdutosCompra.addEventListener('click', (e) =>{
    const btn = e.target.closest('button');

    if(!btn) return;

    const id = btn.dataset.id;

    if(btn.classList.contains("editar-produto-compra")){
        abrirEdicaoProdutosCompra(id);
    }

    if(btn.classList.contains("excluir-produto-compra")){
        abrirExclusaoProdutosCompra(id);
    }

});

editarProdutoDialog.addEventListener('submit', (e) =>{
    e.preventDefault();

    const compra = compras.find((c) => c.id === compraAtualId);

    if(!compra) return;

    const produto = (compra.produtos ?? []).find((p) => p.idProduto === editingProdutoId);

    if(!produto) return;

    const novoNomeProduto = editarNomeProduto.value.trim().toUpperCase();
    const novaQuantidadeProduto = Number(editarQuantidadeProduto.value);

    if(novoNomeProduto !== "" && novaQuantidadeProduto > 0 && Number.isFinite(novaQuantidadeProduto)){
        produto.nomeProduto = novoNomeProduto;
        produto.quantidadeProduto = novaQuantidadeProduto;
        salvarCompras(compras);
        renderizarProdutosCompra();
        editarProdutoDialog.close();

        editingProdutoId = null;
    }

});

fecharEdicaoProduto.addEventListener('click', () =>{
    editarProdutoDialog.close();
});

cancelarEdicaoProduto.addEventListener('click', () =>{
    editarProdutoDialog.close();
});

editarProdutoDialog.addEventListener('close', () => {
    editingProdutoId = null;
});

fecharExclusaoProduto.addEventListener('click', () =>{
    excluirProdutoDialog.close();
});

cancelarExclusaoProduto.addEventListener('click', () =>{
    excluirProdutoDialog.close();
});

excluirProdutoDialog.addEventListener('close', () => {
    deletingProdutoId = null;
});

confirmarExclusaoProduto.addEventListener('click', (e) =>{
    e.preventDefault();
    
    const compra = compras.find((c) => c.id === compraAtualId);

    if(!compra) return;

    compra.produtos = (compra.produtos ?? []).filter((p) => p.idProduto !== deletingProdutoId);
    compra.cotacoes = (compra.cotacoes ?? []).filter((cota) => cota.idProduto !== deletingProdutoId);

    salvarCompras(compras);
    renderizarProdutosCompra();
    renderizarCompras();

    excluirProdutoDialog.close()
});

registrarPrecosBtn.addEventListener('click', () =>{
    const compra = compras.find((c) => c.id === compraAtualId);
    if(!compra) return;
    
    nomeMercadoRegistroPrecos.textContent = "Nenhum mercado selecionado";
    nomeCompraRegistroPrecos.textContent = compra.nome;
    listaPrecoProdutos.textContent = "";
    contadorPrecosRegistro.textContent = "0 de 0 PREÇOS";
    barraProgresso.value = 0;

    mensagemRegistroPrecos.textContent = "";
    mensagemRegistroPrecos.classList.remove("feedback-sucesso");
    mensagemRegistroPrecos.classList.remove("feedback-error");

    mercadoAtualId = null;

    window.location.hash = "registrar-precos";

    precosNaoSalvos = false;

    renderizarMercadosRegistroPrecos();
});

listaMercadosRegistroPreco.addEventListener('click', (e) =>{

    const btn = e.target.closest('button');

    if(!btn) return;

    const idBtn = btn.dataset.id;
    
    if(btn.classList.contains("mercado-registro-precos")){
        if(mercadoAtualId === idBtn) return;

        if(precosNaoSalvos === true){
            const confirmarDescarte = window.confirm("Existem preços não salvos. Deseja descartá-los?");
            if(!confirmarDescarte) return;
        }

        precosNaoSalvos = false;

        mercadoAtualId = idBtn;

        const botoesMercados = listaMercadosRegistroPreco.querySelectorAll(".mercado-registro-precos");
        
        botoesMercados.forEach((b) =>{
            const selecionado = b.dataset.id === mercadoAtualId;

            b.classList.toggle("market-switch-active", selecionado);
        })
    }

    const mercados = carregarMercados();

    const mercado = mercados.find((m) => m.id === mercadoAtualId);
    if(!mercado) return;

    nomeMercadoRegistroPrecos.textContent = mercado.nome;

    renderizarProdutosRegistroPrecos();
    
    mensagemRegistroPrecos.textContent = "";
    mensagemRegistroPrecos.classList.remove("feedback-sucesso");
    mensagemRegistroPrecos.classList.remove("feedback-error");
});

listaPrecoProdutos.addEventListener('input', () =>{
    precosNaoSalvos = true;
});

formRegistroPrecos.addEventListener('submit', (e) =>{
    e.preventDefault();

    if (mercadoAtualId === null) return;

    const precoProdutoInput = document.querySelectorAll(".preco-produto-input");

    const compra = compras.find((c) => c.id === compraAtualId);
    if(!compra) return;
    compra.cotacoes ??= [];

    let precoInvalido = false;

    precoProdutoInput.forEach((p) =>{
       const precoDigitado = p.value.trim().replace("," , ".");

       if (precoDigitado === "") {
           
            const cotacaoCorrespondente = compra.cotacoes.filter((cota) => cota.idProduto !== p.dataset.id || cota.idMercado !== mercadoAtualId);

            compra.cotacoes = cotacaoCorrespondente;

            return;
        }

        const valorDigitado = Number(precoDigitado);
        
        if(!Number.isFinite(valorDigitado) || valorDigitado <= 0) {
            precoInvalido = true;
            return;
        };

        const cotacaoExistente = compra.cotacoes.find((cota) => cota.idProduto === p.dataset.id && cota.idMercado === mercadoAtualId);

        const cotacao = {
            idProduto : p.dataset.id,
            idMercado : mercadoAtualId,
            valor: valorDigitado
        }

        if(!cotacaoExistente){
            compra.cotacoes.push(cotacao);
        } else {
            cotacaoExistente.valor = valorDigitado;
        }
    });

    salvarCompras(compras);
    renderizarProdutosRegistroPrecos();
    precosNaoSalvos = false;

    if (precoInvalido === false) {
        mensagemRegistroPrecos.classList.remove("feedback-error");
        mensagemRegistroPrecos.classList.add("feedback-sucesso");
        mensagemRegistroPrecos.textContent = "Preços salvos com sucesso!";
    } else {
        mensagemRegistroPrecos.classList.remove("feedback-sucesso");
        mensagemRegistroPrecos.classList.add("feedback-error");
        mensagemRegistroPrecos.textContent = "Digite um preço válido!";
    }
});

window.addEventListener('hashchange', () => {
    if(window.location.hash === "#compras"){
        compras = carregarCompras();
        renderizarCompras();
        atualizarContadoresCompras();
    }

});

abrirComparacao.addEventListener('click', () => {
    const compra = compras.find((c) => c.id === compraAtualId);
    if(!compra) return;

    if(precosNaoSalvos === true){
        const confirmarDescarte = window.confirm("Existem preços não salvos. Deseja descartá-los?");
        if(!confirmarDescarte) return;
    }

    let comparacaoValida = false;

    if(compra.mercadosIds?.length > 1 && compra.produtos?.length > 0){
        comparacaoValida = true;
    }

    if(comparacaoValida === true){
        window.location.hash = "#comparar-precos";

        renderizarComparacao();
    }
});


listaComparacao.addEventListener('change', (e) => {
    const radio = e.target
    if(!radio.matches('.comparacao-empate-radio')) return;

    const compra = compras.find((c) => c.id === compraAtualId);
    if(!compra) return;

    if(!compra.desempates || Array.isArray(compra.desempates)) {
        compra.desempates = {};
    }

    compra.desempates[radio.dataset.idProduto] = radio.value;
    salvarCompras(compras);
});

finalizarCompraBtn.addEventListener('click', () => {
    const compra = compras.find((c) => c.id === compraAtualId);
    if(!compra) return;

    gerarResultadoCompra(compra);
});

function adicionarCompra(){

    const nome = nomeCompraInput.value.trim().toUpperCase();

    const compra = {
        id: crypto.randomUUID(),
        nome,
        status: "rascunho",
        criadaEm: new Date().toISOString(),
        mercadosIds: [],
        produtos: [],
        cotacoes: [],
        desempates: {}
    }

    if(nome !== ""){
        compras.push(compra);
        salvarCompras(compras);
        novaCompraDialog.close();
    }

    nomeCompraInput.value = '';
    renderizarCompras();
    atualizarContadoresCompras();
    
}

function renderizarCompras(){

    if(compras.length === 0){
        comprasVazio.style.display = "";
        listaCompras.style.display = "none";
    } else {
        comprasVazio.style.display = "none";
        listaCompras.style.display = "";
    }

    listaCompras.innerHTML = '';

    const modeloCompra = document.getElementById("modelo-compra");

    compras.forEach((c) => {
        const copiaTemplate = modeloCompra.content.cloneNode(true); 
        const tituloTemplate = copiaTemplate.querySelector('.compra-nome');
        const dataTemplate = copiaTemplate.querySelector('.compra-data');

        const EditarBtn = copiaTemplate.querySelector('.editar-compra');
        const ExcluirBtn = copiaTemplate.querySelector('.excluir-compra');
        const ContinuarBtn = copiaTemplate.querySelector('.continuar-compra');

        tituloTemplate.textContent = c.nome;
        dataTemplate.textContent = new Date(c.criadaEm).toLocaleDateString('pt-BR', {day: '2-digit', month: '2-digit', year: 'numeric'});
        
        EditarBtn.dataset.id = c.id;
        ExcluirBtn.dataset.id = c.id;
        ContinuarBtn.dataset.id = c.id;

        const contadorCompraDetalhes = copiaTemplate.querySelector('.compra-detalhes');
        const quantidadeMercados = c.mercadosIds?.length ?? 0;
        const quantidadeProdutos = c.produtos?.length ?? 0;

        contadorCompraDetalhes.textContent = `${quantidadeProdutos} PRODUTO${quantidadeProdutos ===1 ? "" : "S"} • ${quantidadeMercados} MERCADO${quantidadeMercados ===1 ? "" : "S"}`; 

        listaCompras.appendChild(copiaTemplate);
    });
}

function atualizarContadoresCompras(){
     if(compras.length === 1) {
        totalCompras.innerHTML = `${compras.length} COMPRA`;
    } else {
        totalCompras.innerHTML = `${compras.length} COMPRAS`;
    }

    const rascunhoCount = compras.filter((c) => c.status === "rascunho").length;
    const finalizadasCount = compras.filter((c) => c.status === "finalizada").length;

    resumoRascunho.innerHTML = rascunhoCount;
    resumoFinalizadas.innerHTML = finalizadasCount;
    resumoCompras.innerHTML = compras.length;
}

function excluirCompra(id){
    if(!id) return;

    compras = compras.filter((c) => c.id !== id);
    
    renderizarCompras();
    atualizarContadoresCompras();
    salvarCompras(compras);
}

function abrirEditarCompra(id){
    editingCompraId = id;
    editarCompraDialog.showModal();

    const compra = compras.find((c) => c.id === id);
    editarCompraNome.value = compra.nome;
}

//mercado

function renderizarMercadosDisponiveis() {
    let mercadosDisponiveis = carregarMercados();

    const compra = compras.find((c) => c.id === compraAtualId);
    const idsSalvos = compra?.mercadosIds ?? [];

    const modeloMercadosDisponiveis = document.getElementById("modelo-mercado-selecao");

    listaMercadosDisponiveis.innerHTML = '';
    

    mercadosDisponiveis.forEach((m) => {

        const copiaTemplate = modeloMercadosDisponiveis.content.cloneNode(true); 
        const nomeMercadoTemplate = copiaTemplate.querySelector('.mercado-selecao-nome');
        const checkboxMercadoTemplate = copiaTemplate.querySelector('.mercado-selecao-checkbox');

        nomeMercadoTemplate.textContent = m.nome;
        checkboxMercadoTemplate.value = m.id;
        checkboxMercadoTemplate.checked = idsSalvos.includes(m.id);

        listaMercadosDisponiveis.appendChild(copiaTemplate);
    });

    atualizarEstadoMercado();
}

function obterMercadosSelecionados(){
    const marcados = document.querySelectorAll(
    '.mercado-selecao-checkbox:checked'
    );

    const ids = Array.from(marcados).map((checkbox) => {
        return checkbox.value;
    });    

    return ids;
}

function atualizarEstadoMercado(){
    const ids = obterMercadosSelecionados();

    contadorMercados.textContent = `${ids.length} de 4 selecionados`;

    const checkboxes = listaMercadosDisponiveis.querySelectorAll(
        '.mercado-selecao-checkbox'
    );

    checkboxes.forEach((checkbox) => {
        checkbox.disabled = ids.length >= 4 && !checkbox.checked;
    });
}


//produtos

function adicionarProdutosCompra(){
    const nomeProduto = nomeProdutoInput.value.trim().toUpperCase();
    const quantidadeProduto = Number(quantidadeInput.value);

    const idCompra = compraAtualId;

    const compra = compras.find((c) => c.id === idCompra);
    
    const produto = {
        idProduto: crypto.randomUUID(),
        nomeProduto,
        quantidadeProduto,
    };

    
    if(nomeProduto !== "" && quantidadeProduto > 0 && Number.isFinite(quantidadeProduto)){
        compra.produtos ??= [];
        compra.produtos.push(produto);
        salvarCompras(compras);
        renderizarProdutosCompra();
        renderizarCompras();
    }

    nomeProdutoInput.value = "";
    quantidadeInput.value = 1;
    nomeProdutoInput.focus();
    
}

function renderizarProdutosCompra(){
    const compra = compras.find((c) => c.id === compraAtualId);
    const produtosCompra = compra?.produtos ?? [];
    
    const modeloTemplateProdutos = document.getElementById("modelo-produto-compra");
    const produtosVazio = document.getElementById("produtos-compra-vazio");

    const contadorProdutosCompra = document.getElementById("contador-produtos-compra");

    if(produtosCompra.length === 0){
        produtosVazio.style.display = "";
        listaProdutosCompra.style.display = "none";
    } else {
        produtosVazio.style.display = "none";
        listaProdutosCompra.style.display = "";
    }

    listaProdutosCompra.innerHTML = "";

    produtosCompra.forEach((p) =>{
        const copiaTemplateProdutos = modeloTemplateProdutos.content.cloneNode(true);
        const nomeProdutoTemplate = copiaTemplateProdutos.querySelector(".produto-compra-nome");
        const quantidadeProdutoTemplate = copiaTemplateProdutos.querySelector(".produto-compra-quantidade");

        const editarProdutoBtn = copiaTemplateProdutos.querySelector(".editar-produto-compra");
        const excluirProdutoBtn = copiaTemplateProdutos.querySelector(".excluir-produto-compra");

        nomeProdutoTemplate.textContent = p.nomeProduto;
        quantidadeProdutoTemplate.textContent = p.quantidadeProduto;

        editarProdutoBtn.dataset.id = p.idProduto;
        excluirProdutoBtn.dataset.id = p.idProduto;

        listaProdutosCompra.append(copiaTemplateProdutos);
    });

    contadorProdutosCompra.textContent = `${produtosCompra.length} PRODUTO${produtosCompra.length ===1 ? "" : "S"}`;
}

function abrirEdicaoProdutosCompra(id){
    editingProdutoId = id;
    
    const compra = compras.find((c) => c.id === compraAtualId);

    if(!compra) return;

    const produto = (compra.produtos ?? []).find((p) => p.idProduto === editingProdutoId);

    if(!produto) return;

    editarNomeProduto.value = produto.nomeProduto;
    editarQuantidadeProduto.value = produto.quantidadeProduto;

    editarProdutoDialog.showModal();
}

function abrirExclusaoProdutosCompra(id){
    deletingProdutoId = id;

    const compra = compras.find((c) => c.id === compraAtualId);
    if(!compra) return
    
    const produto = (compra.produtos ?? []).find((p) => p.idProduto === deletingProdutoId);
    if(!produto) return

    const nomeExcluirProduto = document.getElementById("excluir-produto-compra-descricao");

    nomeExcluirProduto.textContent = `DESEJA REALMENTE EXCLUIR ${produto.nomeProduto} DESTA COMPRA ?`;

    excluirProdutoDialog.showModal();
}

function renderizarMercadosRegistroPrecos(){
    const compra = compras.find((c) => c.id === compraAtualId);

    const mercados = carregarMercados();

    const mercadosSelecionados = mercados.filter((m)=> (compra.mercadosIds ?? []).includes(m.id)); 

    const mercadoRegistroPrecosTemplate = document.getElementById("modelo-mercado-registro-precos");

    listaMercadosRegistroPreco.innerHTML = ""; 
    
    mercadosSelecionados.forEach((m) =>{
        const registroPrecosCopia = mercadoRegistroPrecosTemplate.content.cloneNode(true);
        const mercadoRegistroPrecosBtn = registroPrecosCopia.querySelector(".mercado-registro-precos");

        mercadoRegistroPrecosBtn.textContent = m.nome;
        mercadoRegistroPrecosBtn.dataset.id = m.id; 
        
        listaMercadosRegistroPreco.appendChild(registroPrecosCopia);
        
    });
    
}

function renderizarProdutosRegistroPrecos(){
    const compra = compras.find((c) => c.id === compraAtualId);

    const produtos = compra.produtos;

    listaPrecoProdutos.textContent = "";
    
    compra.cotacoes ??= [];

    const totalProdutos = produtos.length;

    const cotacoesMercadoAtual = compra.cotacoes.filter((cota) => cota.idMercado === mercadoAtualId);

    const totalCotacoesMercadoAtual = cotacoesMercadoAtual.length;


    contadorPrecosRegistro.textContent = `${totalCotacoesMercadoAtual} de ${totalProdutos} PREÇO${totalProdutos === 1 ? "" : "S"}`;

    const percentual = totalProdutos > 0 ? (totalCotacoesMercadoAtual / totalProdutos) * 100 : 0;

    barraProgresso.value = percentual;

    produtos.forEach((p) =>{

        const cotacao = compra.cotacoes?.find((cota) => cota.idProduto === p.idProduto && cota.idMercado === mercadoAtualId);


        const copiaTemplateModeloPrecoProduto = modeloPrecoProduto.content.cloneNode(true);
        const precoProdutoNome = copiaTemplateModeloPrecoProduto.querySelector(".preco-produto-nome");
        const quantidadeProdutoNome = copiaTemplateModeloPrecoProduto.querySelector(".preco-produto-quantidade");
        const inputPrecoProdutoNome = copiaTemplateModeloPrecoProduto.querySelector(".preco-produto-input");

        precoProdutoNome.textContent = p.nomeProduto;
        quantidadeProdutoNome.textContent = p.quantidadeProduto;
        inputPrecoProdutoNome.value = cotacao?.valor ?? "";

        inputPrecoProdutoNome.dataset.id = p.idProduto;

        listaPrecoProdutos.append(copiaTemplateModeloPrecoProduto);
    });
}

function renderizarComparacao(){
    const templateComparacaoProduto = document.getElementById("modelo-produto-comparacao");

    const templateComparacaoOferta = document.getElementById("modelo-oferta-comparacao");

    const compra = compras.find((c) => c.id === compraAtualId);

    const mercados = carregarMercados();

    const mercadosSelecionados = mercados.filter((m)=> (compra.mercadosIds ?? []).includes(m.id));

    listaComparacao.textContent = "";

    nomeComparacao.textContent = compra.nome;

    compra.produtos.forEach((p) =>{
        const copiaTemplateComparacaoProduto = templateComparacaoProduto.content.cloneNode(true);
        const nomeProdutoComparacao = copiaTemplateComparacaoProduto.querySelector(".comparacao-produto-nome");
        const quantidadeProdutoComparacao = copiaTemplateComparacaoProduto.querySelector(".comparacao-produto-quantidade");
        const containerComparacao = copiaTemplateComparacaoProduto .querySelector(".comparacao-ofertas");
        
        nomeProdutoComparacao.textContent = p.nomeProduto;
        quantidadeProdutoComparacao.textContent = p.quantidadeProduto;

        const cotacao = (compra.cotacoes ?? []).filter((cota) => cota.idProduto === p.idProduto && (compra.mercadosIds ?? []).includes(cota.idMercado) && Number.isFinite(cota.valor) && cota.valor > 0);

        const valores = cotacao.map((cota) => cota.valor);
        const menorValor = valores.length > 0 ? Math.min(...valores) : null;

        const cotacaoEmpate = cotacao.filter((cota) => cota.valor === menorValor);
        
        if (cotacaoEmpate.length > 1) {

            const comparacaoEmpate = copiaTemplateComparacaoProduto.querySelector(".comparacao-empate");
            comparacaoEmpate.hidden = false;

            const templateOpcaoEmpate = document.getElementById("modelo-opcao-empate");

            const containerOpcoes = copiaTemplateComparacaoProduto.querySelector(".comparacao-opcoes-empate");

            cotacaoEmpate.forEach((cota) => {
                const opcaoEmpateCopia = templateOpcaoEmpate.content.cloneNode(true);

                const empateRadio = opcaoEmpateCopia.querySelector(".comparacao-empate-radio");
                const empateNome = opcaoEmpateCopia.querySelector(".comparacao-empate-nome");

                const mercado = mercadosSelecionados.find((m) => m.id === cota.idMercado);

                if (!mercado) return;

                empateRadio.value = cota.idMercado;
                empateRadio.name = `empate-${p.idProduto}`;
                empateRadio.dataset.idProduto = p.idProduto;
                empateRadio.checked = compra.desempates?.[p.idProduto] === cota.idMercado;

                empateNome.textContent = mercado.nome;

                containerOpcoes.append(opcaoEmpateCopia);
            });
        }

        mercadosSelecionados.forEach((m, index) =>{
            const copiaTemplateComparacaoOferta = templateComparacaoOferta.content.cloneNode(true);
            const nomeMercadoComparacao = copiaTemplateComparacaoOferta.querySelector(".comparacao-mercado-nome");
            const precoMercadoComparacao = copiaTemplateComparacaoOferta.querySelector(".comparacao-mercado-preco");
            const blocoOferta = copiaTemplateComparacaoOferta.querySelector(".offer-tile");

            const cotacao = compra.cotacoes?.find((cota) => cota.idProduto === p.idProduto && cota.idMercado === m.id);

            let valorValido = cotacao?.valor;
            valorValido = Number.isFinite(valorValido) && valorValido > 0 ? valorValido : null;
            valorValido = valorValido?.toLocaleString("pt-BR", {style: "currency", currency: "BRL"});
            
            nomeMercadoComparacao.textContent = m.nome;
            
            valorValido ? precoMercadoComparacao.textContent = valorValido : precoMercadoComparacao.textContent = "—";

            if(mercadosSelecionados.length === 3 && index === 2){
                blocoOferta.classList.add("offer-wide");
            }

            if(cotacao?.valor === menorValor && cotacao.idMercado === m.id && Number.isFinite(menorValor) && menorValor > 0){
                blocoOferta.classList.add("offer-best");
                const offerCheckmark = copiaTemplateComparacaoOferta.querySelector(".offer-check");
                offerCheckmark.hidden = false;
            }

            containerComparacao.append(copiaTemplateComparacaoOferta);
        });        

        listaComparacao.append(copiaTemplateComparacaoProduto);
    });
}

function gerarResultadoCompra(compra){

    const produtosPorMercado = {};

    compra.produtos.forEach((p) =>{
        const cotacao = (compra.cotacoes ?? []).filter((cota) => cota.idProduto === p.idProduto && (compra.mercadosIds ?? []).includes(cota.idMercado) && Number.isFinite(cota.valor) && cota.valor > 0);

        const valores = cotacao.map((cota) => cota.valor);

        const menorValor = valores.length > 0 ? Math.min(...valores) : null;

        if(menorValor === null) {
            console.log("Produto sem preço:", p.nomeProduto);
            return;
        }

        const mercadosMaisBarato = cotacao.filter((cota) => cota.valor === menorValor);

        let cotacaoVencedora = null;

        if(mercadosMaisBarato.length === 1){
            cotacaoVencedora = mercadosMaisBarato[0];           
        }

        if(mercadosMaisBarato.length > 1){
            const desempateEscolhido = compra.desempates?.[p.idProduto];

            cotacaoVencedora = mercadosMaisBarato.find((cota) => cota.idMercado === desempateEscolhido);
        }

        if(!cotacaoVencedora){
            console.log("Empate pendente:", p.nomeProduto);
            return;
        }

        let subtotalProduto = cotacaoVencedora.valor * p.quantidadeProduto;

        const idMercado = cotacaoVencedora.idMercado;

        if(!produtosPorMercado[idMercado]){
            produtosPorMercado[idMercado] = [];
        }

        produtosPorMercado[idMercado].push({
            idProduto: p.idProduto,
            nomeProduto: p.nomeProduto,
            quantidadeProduto: p.quantidadeProduto,
            precoUnitario: cotacaoVencedora.valor,
            subtotalProduto: subtotalProduto
        });

    });

    const totaisPorMercado = {};

    Object.entries(produtosPorMercado).forEach(([idMercado, produtos]) => {
        
    });

    console.log(produtosPorMercado);
}

renderizarCompras();
atualizarContadoresCompras();