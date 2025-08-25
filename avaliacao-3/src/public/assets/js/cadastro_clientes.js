class CadastroClientesEventos {

  preencherDetalhesDoCliente() {
    var clienteId = new URL(location).searchParams.get('idCli');
    if (clienteId) {
      fetch(`cadastro_clientes.php?id=${clienteId}`, {
        method: 'GET',
      })
        .then(response => response.json())
        .then(function (cliente) {
          document.getElementById('nome').value = cliente.dados[0].nome;
          document.getElementById('situacao').value = cliente.dados[0].situacao == 'A' ? 'Ativo' : 'Inativo';
          document.getElementById('email').value = cliente.dados[0].email;
          document.getElementById('telefone').value = cliente.dados[0].telefone;
          document.getElementById('endereco').value = cliente.dados[0].endereco;
          document.getElementById('cep').value = cliente.dados[0].cep;
          document.getElementById('numero').value = cliente.dados[0].numero;
          document.getElementById('descricao').value = cliente.dados[0].descricao;
        })
        .catch(function (err) {
          console.log('Erro ao buscar detalhes do cliente', err);
        });
    }
  }

  clickButtonCancelar() {
    var button = document.querySelector('#submitButton-cancelar-cliente');

    button.addEventListener('click', function () {
      window.location.href = 'clientes.php';
    });
  }

  clickButtonSave() {

    var button = document.querySelector('#submitButton-salvar-cliente');

    button.addEventListener('click', function () {
      var nomeCliente = document.querySelector('#nome');
      var situacaoCliente = document.querySelector('#situacao')

      var camposObrigatorios = {
        'Nome': nomeCliente.value,
        'Situação': situacaoCliente.value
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

      var formData = new FormData();
      formData.append('nome', nomeCliente.value);
      formData.append('situacao', situacaoCliente.value);
      formData.append('email', document.querySelector('#email').value);
      formData.append('telefone', document.querySelector('#telefone').value);
      formData.append('endereco', document.querySelector('#endereco').value);
      formData.append('cep', document.querySelector('#cep').value);
      formData.append('numero', document.querySelector('#numero').value);
      formData.append('descricao', document.querySelector('#descricao').value);

      var urlParams = new URLSearchParams(window.location.search);
      var clienteId = urlParams.get('idCli')
      var requestMethod = 'POST';
      var endpoint = 'cadastro_clientes.php';

      if (clienteId) {
        requestMethod = 'POST';
        endpoint += `?id=${clienteId}`;
      }

      fetch(endpoint, {
        method: requestMethod,
        body: formData,
      })
        .then((response) => response.json())
        .then(function (responseBody) {
          if (clienteId) {
            if (responseBody.tipo == 'success') {
              Toastify({
                text: 'Cliente atualizado com sucesso!',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#66cc66',
              }).showToast();

              setTimeout(function () {
                window.location.href = 'clientes.php';
              }, 850);
            } else {
              Toastify({
                text: 'Nome do cliente já existe!',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#ff6666',
              }).showToast();
            }
          } else {
            if (responseBody.tipo == 'success') {
              Toastify({
                text: 'Cliente cadastrado com sucesso!',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#66cc66',
              }).showToast();

              setTimeout(function () {
                window.location.href = 'clientes.php';
              }, 850);
            } else if (responseBody.tipo == 'exists') {
              Toastify({
                text: 'Nome do cliente já existe!',
                duration: 3000,
                gravity: 'top',
                position: 'center',
                backgroundColor: '#ff6666',
              }).showToast();
            } else {
              Toastify({
                text: 'Nome do clientes já existe!',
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
  var events = new CadastroClientesEventos();

  events.clickButtonSave();
  events.clickButtonCancelar();
  events.preencherDetalhesDoCliente();
}
