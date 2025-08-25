class CadastroPedidosEventos {

  preencherDetalhesDoPedido() {
    var pedidoId = new URL(location).searchParams.get('idPed');
    if (pedidoId) {
      fetch(`cadastro_pedidos.php?id=${pedidoId}`, {
        method: 'GET',
      })
        .then(response => response.json())
        .then((response) => {
          var produtos = response.dados;

          document.getElementById('nomeCliente').value = produtos[0].nomeCliente;
          document.getElementById('dataPedido').value = produtos[0].dataVenda;
          document.getElementById('subTotalPedido').value = produtos[0].subtotal;
          document.getElementById('desconto').value = produtos[0].percentualDesconto;
          document.getElementById('totalPedido').value = produtos[0].totalComDesconto;

          var tabelaProdutos = document.getElementById('table-body-pedido');
          tabelaProdutos.innerHTML = '';

          produtos.forEach((produto) => {
            var novaLinha = tabelaProdutos.insertRow();
            novaLinha.setAttribute('data-id', produto.idProduto);

            var celulaNome = novaLinha.insertCell(0);
            var celulaPreco = novaLinha.insertCell(1);
            var celulaQuantidade = novaLinha.insertCell(2);
            var celulaAcoes = novaLinha.insertCell(3);

            celulaNome.innerHTML = produto.nome;

            var inputPreco = document.createElement('input');
            inputPreco.type = 'number';
            inputPreco.value = parseFloat(produto.preco).toFixed(2);
            inputPreco.addEventListener('input', () => {
                var novoPreco = parseFloat(inputPreco.value);

                if (novoPreco >= 0) {
                    produto.preco = novoPreco;
                    this.recalcularTotalPedido();
                } else {
                    Toastify({
                        text: 'O preço deve ser maior que zero!',
                        duration: 3000,
                        gravity: 'top',
                        position: 'center',
                        backgroundColor: '#ff6666',
                    }).showToast();
                    inputPreco.value = parseFloat(produto.preco).toFixed(2);
                }
            });

            celulaPreco.appendChild(inputPreco);


            celulaPreco.appendChild(inputPreco);

            var inputQuantidade = document.createElement('input');
            inputQuantidade.type = 'number';
            inputQuantidade.value = produto.quantidade;
            inputQuantidade.addEventListener('input', () => {
              var novaQuantidade = parseInt(inputQuantidade.value);
              if (novaQuantidade > 0) {
                produto.quantidade = novaQuantidade;
                this.recalcularTotalPedido();
              } else {
                Toastify({
                  text: 'A quantidade deve ser maior que zero!',
                  duration: 3000,
                  gravity: 'top',
                  position: 'center',
                  backgroundColor: '#ff6666',
                }).showToast();
                inputQuantidade.value = produto.quantidade;
              }
            });


            celulaQuantidade.appendChild(inputQuantidade);

            var iconeLixeira = document.createElement('img');
            iconeLixeira.src = 'assets/images/lixeira-de-reciclagem.png';
            iconeLixeira.alt = 'Ícone de lixeira';
            iconeLixeira.className = 'icone-excluir';

            var botaoExcluir = document.createElement('button');
            botaoExcluir.appendChild(iconeLixeira);
            botaoExcluir.type = 'button';
            botaoExcluir.addEventListener('click', () => {
              var index = Array.from(tabelaProdutos.children).indexOf(novaLinha);
              tabelaProdutos.deleteRow(index);
              this.recalcularTotalPedido();
            });

            celulaAcoes.appendChild(botaoExcluir);
          });
        })
        .catch((err) => {
          console.log('Erro ao buscar detalhes do pedido', err);
        });
    }

    function validarQuantidade(inputQuantidade, produto) {
      var novaQuantidade = parseInt(inputQuantidade.value);

      if (novaQuantidade <= 0) {
        inputQuantidade.value = produto.quantidade;

        Toastify({
          text: 'A quantidade deve ser maior que zero!',
          duration: 3000,
          gravity: 'top',
          position: 'center',
          backgroundColor: '#ff6666',
        }).showToast();

        return;
      }

      produto.quantidade = novaQuantidade;
      this.recalcularTotalPedido();
    }
  }

  ExibirListaProdutos() {
    fetch('produtos.php?buscar=todos&itensPorPagina=100', {
      method: 'GET',
    })
      .then((response) => response.json())
      .then(function (responseBody) {
        if (responseBody.totalRegistros > 0) {
          const select = document.getElementById('selectProduto');
          var dados = responseBody.dados;

          dados.forEach(element => {
            var opcoes = document.createElement('option');

            opcoes.value = element.id;
            opcoes.innerHTML = element.nome;

            select.appendChild(opcoes);
          });
        }
      })
      .catch(function (err) {
        console.log('Não foi possível realizar a requisição: ', err);
      })
  }

  clickButtonCancelar() {
    var button = document.querySelector('#submitButton-cancelar-pedido');

    button.addEventListener('click', function () {
      window.location.href = 'pedidos.php';
    });
  }

  clickbuttonSave() {

    var button = document.querySelector('#submitButton-salvar-pedido')

    button.addEventListener('click', function () {
      var nomeCliente = document.querySelector('#nomeCliente');
      var dataPedido = document.querySelector('#dataPedido');
      var subtotal = document.querySelector('#subTotalPedido');
      var desconto = document.querySelector('#desconto');
      var totalPedido = document.querySelector('#totalPedido');

      var camposObrigatorios = {
        'Nome': nomeCliente.value,
        'Data do Pedido': dataPedido.value
      };

      var camposFaltando = Object.entries(camposObrigatorios)
        .filter(([campo, valor]) => valor.trim() === '')
        .map(([campo]) => campo);

      if (camposFaltando.length > 0) {
        Toastify({
          text: `Você precisa preencher os campos obrigatórios: ${camposFaltando.join(', ')}!`,
          duration: 3000,
          gravity: 'top',
          position: 'center',
          backgroundColor: '#ff6666',
        }).showToast();
        return false;
      }

      var tabelaProdutos = document.getElementById('table-body-pedido');
      var linhasProdutos = tabelaProdutos.getElementsByTagName('tr');

      if (linhasProdutos.length === 0) {
        Toastify({
          text: 'Você precisa adicionar pelo menos um produto antes de salvar a venda!',
          duration: 3000,
          gravity: 'top',
          position: 'center',
          backgroundColor: '#ff6666',
        }).showToast();
        return false;
      }

      var produtos = [];
      for (var i = 0; i < linhasProdutos.length; i++) {
        var linha = linhasProdutos[i];
        var idProduto = linha.getAttribute('data-id');
        var nomeProduto = linha.cells[0].innerText;
        var precoProduto = linha.cells[1].querySelector('input').value;
        var quantidadeProduto = linha.cells[2].querySelector('input').value;

        var produto = {
          id: idProduto,
          nome: nomeProduto,
          preco: precoProduto,
          quantidade: quantidadeProduto
        };

        produtos.push(produto);
      }

      var formData = new FormData();
      formData.append('produtos', JSON.stringify(produtos));
      formData.append('nome', nomeCliente.value);
      formData.append('dataPedido', dataPedido.value);
      formData.append('subTotalPedido', subtotal.value);
      formData.append('desconto', desconto.value);
      formData.append('totalPedido', totalPedido.value);

      var urlParams = new URLSearchParams(window.location.search);
      var pedidoId = urlParams.get('idPed');
      var requestMethod = 'POST';
      var endpoint = 'cadastro_pedidos.php';

      if (pedidoId) {
        requestMethod = 'POST';
        endpoint += `?id=${pedidoId}`;
      }

      fetch(endpoint, {
        method: requestMethod,
        body: formData,
      })
        .then((response) => response.json())
        .then(function (responseBody) {
          if (pedidoId) {
            if (pedidoId) {
              if (responseBody.tipo == 'success') {
                Toastify({
                  text: 'Pedido atualizado com sucesso!',
                  duration: 3000,
                  gravity: 'top',
                  position: 'center',
                  backgroundColor: '#66cc66',
                }).showToast();

                setTimeout(function () {
                  window.location.href = 'pedidos.php';
                }, 850);
              } else {
                Toastify({
                  text: 'Erro ao atualizar pedido.',
                  duration: 3000,
                  gravity: 'top',
                  position: 'center',
                  backgroundColor: '#ff6666',
                }).showToast();
              }
            }

          } else {
            if (responseBody.tipo == 'success') {
              Toastify({
                text: 'Pedido cadastrado com sucesso!',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#66cc66',
              }).showToast();

              setTimeout(function () {
                window.location.href = 'pedidos.php';
              }, 850);
            } else {
              Toastify({
                text: 'Erro ao cadastrar pedido.',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#ff6666',
              }).showToast();
            }
          }
        })
        .catch(function (err) {
          console.error('Não foi possível realizar a requisição', err);
          Toastify({
            text: 'Falha na requisição',
            duration: 3000,
            gravity: 'top',
            position: 'center',
            backgroundColor: '#ff6666',
          }).showToast();
        });
    });
  }

  incluirProduto() {
    var button = document.getElementById('incluir-item');

    button.addEventListener('click', () => {
      var produtoId = document.getElementById('selectProduto').value;
      var quantidadeFixa = 1;
      var precoDoProduto = this.buscarPrecoDoProduto(produtoId);

      var produto = {
        id: produtoId,
        nome: document.getElementById('selectProduto').options[document.getElementById('selectProduto').selectedIndex].text,
        preco: precoDoProduto,
        quantidade: quantidadeFixa
      };

      this.carregarProdutosAdicionados(produto, quantidadeFixa, true);

    });
  }

  carregarProdutosAdicionados(produto, quantidade, pedidoExistente) {
    var tabela = document.getElementById('table-body-pedido');
    var linhasProdutos = tabela.getElementsByTagName('tr');
    var produtoExistente = false;

    for (var i = 0; i < linhasProdutos.length; i++) {
      var linha = linhasProdutos[i];
      if (linha.getAttribute('data-id') === produto.id) {
        produtoExistente = true;
        var celulaQuantidade = linha.cells[2].querySelector('input[type="number"]');
        celulaQuantidade.value = parseInt(celulaQuantidade.value) + quantidade;
        produto.quantidade = parseInt(celulaQuantidade.value);
        this.recalcularTotalPedido();
        break;
      }
    }

    if (!produtoExistente) {
      if (pedidoExistente) {
        var linhaExistente = tabela.querySelector(`tr[data-id="${produto.id}"]`);
        if (linhaExistente) {
          var celulaQuantidade = linhaExistente.cells[2].querySelector('input[type="number"]');
          celulaQuantidade.value = parseInt(celulaQuantidade.value) + quantidade;
          produto.quantidade = parseInt(celulaQuantidade.value);
          this.recalcularTotalPedido();
          return;
        }
      }

      var novaLinha = tabela.insertRow();
      novaLinha.setAttribute('data-id', produto.id);

      var celulaNome = novaLinha.insertCell(0);
      var celulaPreco = novaLinha.insertCell(1);
      var celulaQuantidade = novaLinha.insertCell(2);
      var celulaAcoes = novaLinha.insertCell(3);

      celulaNome.innerHTML = produto.nome;

      this.buscarPrecoDoProduto(produto.id, (preco) => {
        var inputPreco = document.createElement('input');
        inputPreco.type = 'number';
        inputPreco.value = parseFloat(preco).toFixed(2);
        inputPreco.addEventListener('input', () => {
            var novoPreco = parseFloat(inputPreco.value);
            if (novoPreco < 0) {
                Toastify({
                    text: 'O preço deve ser maior ou igual a zero!',
                    duration: 3000,
                    gravity: 'top',
                    position: 'center',
                    backgroundColor: '#ff6666',
                }).showToast();
                inputPreco.value = parseFloat(preco).toFixed(2);
            } else {
                produto.preco = novoPreco;
                this.recalcularTotalPedido();
            }
        });
        celulaPreco.appendChild(inputPreco);

        this.recalcularTotalPedido();
    });

      var inputQuantidade = document.createElement('input');
      inputQuantidade.type = 'number';
      inputQuantidade.value = quantidade;
      inputQuantidade.addEventListener('input', () => {
        var novaQuantidade = parseInt(inputQuantidade.value);
        if (novaQuantidade <= 0) {
          Toastify({
            text: 'A quantidade deve ser maior que zero!',
            duration: 3000,
            gravity: 'top',
            position: 'center',
            backgroundColor: '#ff6666',
          }).showToast();
          inputQuantidade.value = quantidade;
        } else {
          produto.quantidade = novaQuantidade;
          this.recalcularTotalPedido();
        }
      });

      celulaQuantidade.appendChild(inputQuantidade);

      var iconeLixeira = document.createElement('img');
      iconeLixeira.src = 'assets/images/lixeira-de-reciclagem.png';
      iconeLixeira.alt = 'Ícone de lixeira';
      iconeLixeira.className = 'icone-excluir';

      var botaoExcluir = document.createElement('button');
      botaoExcluir.appendChild(iconeLixeira);
      botaoExcluir.type = 'button';
      botaoExcluir.addEventListener('click', () => {
        var linhaParaRemover = novaLinha;
        linhaParaRemover.parentNode.removeChild(linhaParaRemover);
        this.recalcularTotalPedido();
      });

      celulaAcoes.appendChild(botaoExcluir);

      this.recalcularTotalPedido();
    }

    this.calcularSubtotal();
  }

  recalcularTotalPedido() {
    var tabelaProdutos = document.getElementById('table-body-pedido');
    var linhasProdutos = tabelaProdutos.getElementsByTagName('tr');
    var totalPedido = 0;

    for (var i = 0; i < linhasProdutos.length; i++) {
      var linha = linhasProdutos[i];
      var precoProduto = linha.cells[1].querySelector('input').value;
      var quantidadeProduto = linha.cells[2].querySelector('input').value;

      totalPedido += parseFloat(precoProduto) * parseInt(quantidadeProduto);
    }

    var desconto = document.getElementById('desconto').value || 0;

    desconto = Math.min(100, Math.max(0, parseFloat(desconto)));

    var totalComDesconto = totalPedido * (1 - desconto / 100);

    document.getElementById('totalPedido').value = totalComDesconto.toFixed(2);

    this.calcularSubtotal();
  }

  calcularSubtotal() {
    var tabelaProdutos = document.getElementById('table-body-pedido');
    var linhasProdutos = tabelaProdutos.getElementsByTagName('tr');
    var subtotal = 0;

    for (var i = 0; i < linhasProdutos.length; i++) {
      var linha = linhasProdutos[i];
      var precoProduto = linha.cells[1].querySelector('input').value;
      var quantidadeProduto = linha.cells[2].querySelector('input').value;

      subtotal += parseFloat(precoProduto) * parseInt(quantidadeProduto);
    }

    document.getElementById('subTotalPedido').value = subtotal.toFixed(2);
  }

  buscarPrecoDoProduto(produtoId, callback) {
    fetch(`produtos.php?id=${produtoId}`, {
      method: 'GET',
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.statusText}`);
        }
        return response.json();
      })
      .then(function (responseBody) {
        if (responseBody.dados && responseBody.dados.length > 0) {
          const produto = responseBody.dados[0];
          if (typeof callback === 'function') {
            callback(produto.preco);
          }
        } else {
          console.log('Produto não encontrado ou dados inválidos.');
        }
      })
      .catch(function (err) {
        console.log('Não foi possível realizar a requisição: ', err.message);
      });
  }
}

const dataAtual = new Date();

const ano = dataAtual.getFullYear();
const mes = (dataAtual.getMonth() + 1).toString().padStart(2, '0');
const dia = dataAtual.getDate().toString().padStart(2, '0');
const dataFormatada = `${ano}-${mes}-${dia}`;

document.getElementById('dataPedido').value = dataFormatada;

window.onload = function () {
  var events = new CadastroPedidosEventos();
  events.clickbuttonSave();
  events.ExibirListaProdutos();
  events.clickButtonCancelar();
  events.incluirProduto();
  events.preencherDetalhesDoPedido();

  var descontoCampo = document.getElementById('desconto');
  descontoCampo.addEventListener('input', function () {
    descontoCampo.value = Math.min(100, Math.max(0, descontoCampo.value));
    events.recalcularTotalPedido();
  });
}