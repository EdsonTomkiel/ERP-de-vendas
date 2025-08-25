class PedidosEventos {
    excluirPedidosSelecionados() {
        var checkboxes = document.querySelectorAll('.pedidoCheckbox:checked');
        if (checkboxes.length > 0) {
            Swal.fire({
                title: 'Deseja excluir o(s) pedidos(s)?',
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
                        this.excluirPedido(id);
                    });
                }
            });
        } else {
            Toastify({
                text: 'Nenhum pedido selecionado para exclusão',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#ff6666',
            }).showToast();
        }
    }

    excluirPedido(id) {
        fetch(`pedidos.php?id=${id}`, {
            method: 'DELETE',
        })
            .then(response => {
                if (response.ok) {
                    Toastify({
                        text: `Pedido ${id} excluído com sucesso`,
                        duration: 3000,
                        gravity: 'top',
                        position: 'center',
                        backgroundColor: '#66cc66',
                    }).showToast();
                    setTimeout(() => {
                        window.location.reload();
                    }, 850);
                } else {
                    return response.json().then(errorBody => {
                        throw new Error(errorBody.message || 'Erro ao excluir o pedido');
                    });
                }
            })
            .catch(error => {
                console.error('Erro ao excluir o pedido', error.message);
                Toastify({
                    text: 'Falha ao excluir o pedido',
                    duration: 3000,
                    gravity: 'top',
                    position: 'center',
                    backgroundColor: '#ff6666',
                }).showToast();
            });
    }

    selecionarTodosCheckbox(checked) {
        var checkboxes = document.querySelectorAll('.pedidoCheckbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = checked;
        });
    }

    editarPedido(id) {
        window.location.href = `cadastro_pedidos.php?idPed=${id}`;
    }
}

const pedidoEvents = new PedidosEventos();

var button = document.querySelector('#btn-lixeira');
button.addEventListener('click', () => {
    pedidoEvents.excluirPedidosSelecionados();
});

const selectAllCheckbox = document.getElementById('selectAll');
selectAllCheckbox.addEventListener('click', function () {
    pedidoEvents.selecionarTodosCheckbox(this.checked);
});

class PedidoVisualizacao {

    filtroNome = '';
    filtroOrdenacao = '';
    filtroDataInicial = '';
    filtroDataFinal = '';

    paginaAtual = 1;
    PedidosPorPagina = 10;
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
        const { paginaAtual, PedidosPorPagina, filtroNome, filtroOrdenacao, filtroDataInicial, filtroDataFinal } = this;
        let url = `pedidos.php?buscar=todos&page=${paginaAtual}&PedidosPorPagina=${PedidosPorPagina}`;
    
        if (filtroNome) {
            url += `&nome=${filtroNome}`;
        }
    
        if (filtroOrdenacao) {
            url += `&ordenacao=${filtroOrdenacao}`;
        }
    
        if (filtroDataInicial) {
            url += `&dataInicial=${filtroDataInicial}`;
        }
    
        if (filtroDataFinal) {
            url += `&dataFinal=${filtroDataFinal}`;
        }
    
        fetch(url, {
            method: 'GET',
        })
        .then((response) => response.json())
        .then((responseBody) => {
            if (responseBody.totalRegistros > 0) {
                this.montarDados(responseBody.dados);
                this.totalPaginas = responseBody.totalPaginas;
                this.atualizarSelecaoPaginas(responseBody.totalPaginas);
            } else {
                this.montarDadosVazio();
            }
        })
        .catch((error) => console.error('Erro ao carregar pedidos:', error));
    }
    

    montarDados(dados) {
        const tbody = document.querySelector('.table-body-pedidos');
        const formatter = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        });

        dados.forEach((element) => {
            let bodyTR = document.createElement('tr');
            bodyTR.classList.add('linha-pedido');
            bodyTR.setAttribute('data-id', element.id);

            let checkboxTD = document.createElement('td');
            let checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.classList.add('pedidoCheckbox');
            checkbox.setAttribute('data-id', element.id);
            checkboxTD.appendChild(checkbox);
            bodyTR.appendChild(checkboxTD);

            let nomeClienteTD = document.createElement('td');
            nomeClienteTD.innerHTML = element.nomeCliente;
            nomeClienteTD.addEventListener('click', () => {
                pedidoEvents.editarPedido(element.id);
            });
            bodyTR.appendChild(nomeClienteTD);

            let dataTD = document.createElement('td');
            dataTD.innerHTML = element.dataVendaFormatada.replace(/-/g, '/');
            dataTD.addEventListener('click', () => {
                pedidoEvents.editarPedido(element.id);
            });
            bodyTR.appendChild(dataTD);

            let valorTotalTD = document.createElement('td');
            valorTotalTD.innerHTML = formatter.format(element.totalComDesconto);
            valorTotalTD.addEventListener('click', () => {
                pedidoEvents.editarPedido(element.id);
            });
            bodyTR.appendChild(valorTotalTD);

            tbody.appendChild(bodyTR);
        });
    }

    montarDadosVazio() {
        const tbody = document.querySelector('.table-body-pedidos');

        let bodyTR = document.createElement('tr');
        let bodyTD = document.createElement('td');
        bodyTD.colSpan = 4;
        bodyTD.textContent = 'Nenhum pedido encontrado!';
        bodyTR.appendChild(bodyTD);

        tbody.appendChild(bodyTR);
    }

    buscarPedidosPorFiltro(nome, ordenacao, dataInicial, dataFinal) {
        this.filtroNome = nome || '';
        this.filtroOrdenacao = ordenacao || '';
        this.filtroDataInicial = dataInicial || '';
        this.filtroDataFinal = dataFinal || '';
    
        let url = `pedidos.php?buscar=todos`;
    
        if (this.filtroNome) {
            url += `&nome=${this.filtroNome}`;
        }
    
        if (this.filtroOrdenacao) {
            url += `&ordenacao=${this.filtroOrdenacao}`;
        }
    
        if (this.filtroDataInicial) {
            url += `&dataInicial=${this.filtroDataInicial}`;
        }
    
        if (this.filtroDataFinal) {
            url += `&dataFinal=${this.filtroDataFinal}`;
        }
    
        this.limparTabela();
    
        fetch(url, {
            method: 'GET',
        })
        .then((response) => response.json())
        .then((responseBody) => {
            if (responseBody.totalRegistros > 0) {
                this.montarDados(responseBody.dados);
            } else {
                this.montarDadosVazio();
            }
        })
        .catch((error) => console.error('Erro ao carregar pedidos:', error));
    }
    

    limparTabela() {
        const tbody = document.querySelector('.table-body-pedidos');
        tbody.innerHTML = '';
    }
}

const btnFiltrarPedidos = document.querySelector('#filtrar');
const pedidosView = new PedidoVisualizacao();

btnFiltrarPedidos.addEventListener('click', () => {
    const nomeClientePedido = document.querySelector('#filterText').value.trim();
    const ordenacaoPedido = document.querySelector('#filterOrder').value;
    const dataInicialPedido = document.querySelector('#dataInicial').value;
    const dataFinalPedido = document.querySelector('#dataFinal').value;

    pedidosView.buscarPedidosPorFiltro(nomeClientePedido, ordenacaoPedido, dataInicialPedido, dataFinalPedido);
});


window.onload = function () {
    pedidosView.inicializarOuvintes();
    pedidosView.configurarPaginacao(10, 1);
};