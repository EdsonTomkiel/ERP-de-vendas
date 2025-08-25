class CadastroProdutosEventos {

  preencherDetalhesDoProduto() {
    var produtoId = new URL(location).searchParams.get('idProd');
    if (produtoId) {
      fetch(`cadastro_produtos.php?id=${produtoId}`, {
        method: 'GET',
      })
        .then(response => response.json())
        .then(function (produto) {
          document.getElementById('nome').value = produto.dados[0].nome;
          document.getElementById('situacao').value = produto.dados[0].situacao == 'A' ? 'Ativo' : 'Inativo';
          document.getElementById('descricao').value = produto.dados[0].descricao;
          document.getElementById('unidade').value = produto.dados[0].unidadeMedida;
          document.getElementById('preco').value = produto.dados[0].preco;
        })
        .catch(function (err) {
          console.log('Erro ao buscar detalhes do produto', err);
        });
    }
  }

  clickButtonCancelar() {
    var button = document.querySelector('#submitButton-cancelar-produto');

    button.addEventListener('click', function () {
      window.location.href = 'produtos.php';
    });
  }

  clickButtonSave() {

    var button = document.querySelector('#submitButton-salvar-produto');

    button.addEventListener('click', function () {
      var nomeProduto = document.querySelector('#nome');
      var situacaoProduto = document.querySelector('#situacao');
      var precoProduto = document.querySelector('#preco');

      var precoFormatado = precoProduto.value.replace(',', '.');

      var camposObrigatorios = {
        'Nome': nomeProduto.value,
        'Preço': precoFormatado,
        'Situação': situacaoProduto.value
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

      var precoNumerico = parseFloat(precoProduto.value);
      if (isNaN(precoNumerico) || precoNumerico <= 0) {
          Toastify({
              text: 'O preço deve ser um valor numérico maior que zero!',
              duration: 3000,
              gravity: 'top',
              position: 'center',
              backgroundColor: '#ff6666',
          }).showToast();
          return false;
      }

      var formData = new FormData();
      formData.append('nome', nomeProduto.value);
      formData.append('situacao', situacaoProduto.value);
      formData.append('preco', precoFormatado);
      formData.append('unidadeMedida', document.querySelector('#unidade').value);
      formData.append('descricao', document.querySelector('#descricao').value);

      var urlParams = new URLSearchParams(window.location.search);
      var produtoId = urlParams.get('idProd')
      var requestMethod = 'POST';
      var endpoint = 'cadastro_produtos.php';

      if (produtoId) {
        requestMethod = 'POST';
        endpoint += `?id=${produtoId}`;
      }

      fetch(endpoint, {
        method: requestMethod,
        body: formData,
      })
        .then((response) => response.json())
        .then(function (responseBody) {
          if (produtoId) {
            if (responseBody.tipo == 'success') {
              Toastify({
                text: 'Produto atualizado com sucesso!',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#66cc66',
              }).showToast();

              setTimeout(function () {
                window.location.href = 'produtos.php';
              }, 850);
            } else {
              Toastify({
                text: 'Nome do produto já existe!',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#ff6666',
              }).showToast();
            }
          } else {
            if (responseBody.tipo == 'success') {
              Toastify({
                text: 'Produto cadastrado com sucesso!',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#66cc66',
              }).showToast();

              setTimeout(function () {
                window.location.href = 'produtos.php';
              }, 850);
            } else if (responseBody.tipo == 'exists') {
              Toastify({
                text: 'Nome do produto já existe!',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#ff6666',
              }).showToast();
            } else {
              Toastify({
                text: 'Nome do produto já existe.',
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
        });
    });
  }
}

window.onload = function () {
  var events = new CadastroProdutosEventos();

  events.clickButtonSave();
  events.clickButtonCancelar();
  events.preencherDetalhesDoProduto();
}
