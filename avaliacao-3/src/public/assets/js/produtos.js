class ProdutoEventos {
    excluirProdutosSelecionados() {
        var checkboxes = document.querySelectorAll('.produtoCheckbox:checked');
        if (checkboxes.length > 0) {
            Swal.fire({
                title: 'Deseja excluir o(s) produto(s)?',
                showCancelButton: true,
                confirmButtonText: 'Sim',
                cancelButtonText: 'Não',
                icon: 'warning',
                customClass: {
                    confirmButton: 'swal-confirm-button',
                    cancelButton: 'swal-cancel-button',
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    checkboxes.forEach(checkbox => {
                        const id = checkbox.getAttribute(('data-id'));
                        this.excluirProduto(id);
                    });
                }
            });
        } else {
            Toastify({
                text: 'Nenhum produto selecionado para exclusão',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#ff6666',
            }).showToast();
        }
    }

    excluirProduto(id) {
        fetch(`produtos.php?id=${id}`, {
            method: 'DELETE',
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao excluir o produto');
                }
                return response.text();
            })
            .then(responseText => {
                const responses = responseText.trim().split('}{');

                responses.forEach((json, index) => {
                    const formattedJSON = (index === 0 ? '' : '{') + json + (index === responses.length - 1 ? '' : '}');

                    try {
                        const result = JSON.parse(formattedJSON);

                        if (result && result.tipo === 'success') {

                            if (index === 0) {
                                Toastify({
                                    text: `Produto(s) excluído(s) com sucesso`,
                                    duration: 3000,
                                    gravity: 'top',
                                    position: 'center',
                                    backgroundColor: '#66cc66',
                                }).showToast();

                                setTimeout(() => {
                                    window.location.reload();
                                }, 1000);
                            }
                        } else {
                            console.error('Erro ao excluir o produto', result ? result.mensagem : 'Resposta inválida');
                            Toastify({
                                text: result && result.mensagem || 'Falha ao excluir o produto, existem vendas vinculadas.',
                                duration: 3000,
                                gravity: 'top',
                                position: 'center',
                                backgroundColor: '#ff6666',
                            }).showToast();
                        }
                    } catch (error) {
                        console.error('Erro ao analisar a resposta JSON', error);
                        Toastify({
                            text: 'Falha ao analisar a resposta do servidor',
                            duration: 3000,
                            gravity: 'top',
                            position: 'center',
                            backgroundColor: '#ff6666',
                        }).showToast();
                    }
                });
            })
            .catch(error => {
                console.error('Erro ao excluir o produto', error.message);
            });
    }

    selecionarTodosCheckbox(checked) {
        var checkboxes = document.querySelectorAll('.produtoCheckbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = checked;
        });
    }

    editarProduto(id) {
        window.location.href = `cadastro_produtos.php?idProd=${id}`;
    }
}

const produtoEvents = new ProdutoEventos();

var button = document.querySelector('#btn-lixeira');
button.addEventListener('click', () => {
    produtoEvents.excluirProdutosSelecionados();
});

const selectAllCheckbox = document.getElementById('selectAll');
selectAllCheckbox.addEventListener('click', function () {
    produtoEvents.selecionarTodosCheckbox(this.checked);
});


let filtroNome = '';
let filtroSituacao = '';
let filtroOrdenacao ='';

class ProdutoVisualizacao {

    paginaAtual = 1;
    itensPorPagina = 10;
    totalPaginas = 1;

    configurarPaginacao(totalPaginas, paginaAtual) {
        this.totalPaginas = totalPaginas;
        this.paginaAtual = paginaAtual;
        this.atualizarPagina();
    }

    inicializarOuvintes() {
        const anteriorButton = document.getElementById('anterior');
        const proximoButton = document.getElementById('proximo');

        anteriorButton.addEventListener('click', () => {
            this.paginaAnterior();
        });
        proximoButton.addEventListener('click', () => {
            this.proximaPagina();
        });

        this.selecionarPagina();
    }
    
    paginaAnterior() {
        if (this.paginaAtual > 1) {
            this.paginaAtual--;
            this.atualizarPagina();
        }
    }

    proximaPagina() {
        if (this.paginaAtual < this.totalPaginas) {
            this.paginaAtual++;
            this.atualizarPagina();
        }
    }

    atualizarPagina() {
        this.limparTabela();
        this.buscarDados();
    }

    selecionarPagina() {
        const selectPaginas = document.getElementById('select');

        selectPaginas.addEventListener('change', () => {
            this.paginaAtual = parseInt(selectPaginas.value);
            this.atualizarPagina();
        });
    }

    atualizarSelecaoPaginas(totalPaginas) {
        const selectPaginas = document.getElementById('select');
        selectPaginas.innerHTML = '';

        for (let i = 1; i <= totalPaginas; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.text = `${i}`;
            selectPaginas.appendChild(option);
        }

        selectPaginas.value = this.paginaAtual;
    }

    buscarDados() {
        const url = `produtos.php?buscar=todos&page=${this.paginaAtual}&itensPorPagina=${this.itensPorPagina}&nome=${filtroNome}&situacao=${filtroSituacao}&ordenacao=${filtroOrdenacao}`;
    
        fetch(url, {
            method: 'GET',
        })
            .then(response => response.json())
            .then(responseBody => {
                if (responseBody.totalRegistros > 0) {
                    this.totalPaginas = responseBody.totalPaginas;
                    this.atualizarSelecaoPaginas(this.totalPaginas);
                    document.getElementById('select').value = this.paginaAtual;
                    this.montarDados(responseBody.dados);
                } else {
                    this.montarDadosVazio();
                }
            })
            .catch(error => console.error('Erro ao carregar produtos:', error))
    }    

    montarDados(dados) {

        const tbody = document.querySelector('.table-body');

        const formatter = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        });

        dados.forEach((element) => {
            let bodyTR = document.createElement('tr');
            bodyTR.classList.add('linha-produto');
            bodyTR.setAttribute('data-id', element.id);

            let checkboxTD = document.createElement('td');
            let checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.classList.add('produtoCheckbox');
            checkbox.setAttribute('data-id', element.id);
            checkboxTD.appendChild(checkbox);
            bodyTR.appendChild(checkboxTD);

            let nomeTD = document.createElement('td');
            nomeTD.innerHTML = element.nome;
            nomeTD.addEventListener('click', () => {
                produtoEvents.editarProduto(element.id);
            });
            bodyTR.appendChild(nomeTD);

            let precoTD = document.createElement('td');
            precoTD.innerHTML = formatter.format(element.preco);

            precoTD.addEventListener('click', () => {
                produtoEvents.editarProduto(element.id);
            });
            bodyTR.appendChild(precoTD);

            let situacaoTD = document.createElement('td');
            situacaoTD.innerHTML = element.situacao === 'A' ? 'Ativo' : 'Inativo';

            situacaoTD.addEventListener('click', () => {
                produtoEvents.editarProduto(element.id);
            });
            bodyTR.appendChild(situacaoTD);

            tbody.appendChild(bodyTR);
        });
    }

    montarDadosVazio() {
        const tbody = document.querySelector('.table-body');

        let bodyTR = document.createElement('tr');
        let bodyTD = document.createElement('td');
        bodyTD.colSpan = 4;
        bodyTD.textContent = 'Nenhum produto encontrado!';
        bodyTR.appendChild(bodyTD);

        tbody.appendChild(bodyTR);
    }

    buscarProdutosPorFiltro(nome, situacao, ordenacao) {
        filtroNome = nome || '';
        filtroSituacao = situacao || '';
        filtroOrdenacao = ordenacao || '';
        let url = `produtos.php?buscar=todos`;

        if (filtroNome) {
            url += `&nome=${filtroNome}`;
        }

        if (filtroSituacao) {
            url += `&situacao=${filtroSituacao}`;
        }

        if (filtroOrdenacao) {
            url += `&ordenacao=${filtroOrdenacao}`;
        }

        this.limparTabela();

        fetch(url, {
            method: 'GET',
        })
            .then((response) => response.json())
            .then((responseBody) => {
                if (responseBody.totalRegistros > 0) {
                    this.totalPaginas = Math.ceil(responseBody.totalRegistros / this.itensPorPagina);
                    this.atualizarSelecaoPaginas(this.totalPaginas);
                    document.getElementById('select').value = this.paginaAtual;
                    this.montarDados(responseBody.dados);
                } else {
                    this.montarDadosVazio();
                }
            })
            .catch((error) => console.error('Erro ao carregar clientes:', error));
    }

    atualizarConfiguracaoPagina() {
        clientesView.configurarPaginacao(this.totalPaginas, this.paginaAtual);
    }

    limparTabela() {
        const tbody = document.querySelector('.table-body');
        tbody.innerHTML = '';
    }
    
}

const btnFiltrar = document.querySelector('#filtrar');
const produtosView = new ProdutoVisualizacao();

btnFiltrar.addEventListener('click', () => {
    const nomeProduto = document.querySelector('#filterText').value.trim();
    const situacaoProduto = document.querySelector('#filterSituacao').value;
    const ordenacaoProduto = document.querySelector('#filterOrder').value;

    produtosView.buscarProdutosPorFiltro(nomeProduto, situacaoProduto, ordenacaoProduto);
});

window.onload = function () {
    produtosView.configurarPaginacao(10, 1);
    produtosView.inicializarOuvintes();
};