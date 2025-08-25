<?php
    include('../app/configClientes.php');
    include('header.php');
?>

<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro de Clientes</title>
    <link rel="stylesheet" href="assets/css/cadastro_clientes.css">
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/toastify-js/src/toastify.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/toastify-js"></script>
</head>

<body>

    <div id="app">
        <h1>Cadastro de Clientes</h1>
        <div id="clienteForm">
            <div class="input-container">
                <div class="form-group">
                    <label for="nome">Nome:</label>
                    <input type="text" id="nome" required>
                </div>

                <div class="form-group-situacao">
                    <label for="situacao">Situação:</label>
                    <select id="situacao" name="situacao">
                        <option value="Ativo">Ativo</option>
                        <option value="Inativo">Inativo</option>
                    </select>
                </div>
            </div>

            <div class="form-group-contato">
                <div class="form-group">
                    <label for="email">E-mail:</label>
                    <input type="email" id="email" required>
                </div>

                <div class="form-group">
                    <label for="telefone">Telefone:</label>
                    <input type="tel" id="telefone" required>
                </div>
            </div>
            <div class="input-container">

                <div class="form-group">
                    <label for="endereco">Endereço</label>
                    <input type="text" id="endereco" required>
                </div>
                <div class="form-group">
                    <label for="cep">CEP</label>
                    <input type="number" id="cep" name="cep">
                </div>

                <div class="form-group">
                    <label for="preco">Número</label>
                    <input type="number" id="numero" name="numero">
                </div>

            </div>

            <div class="form-group">
                <label for="descricao">Observações</label>
                <textarea id="descricao" name="descricao"></textarea>
            </div>

            <button type="button" id="submitButton-salvar-cliente" class="btn-salvar">Salvar Cliente</button>
            <button type="button" id="submitButton-cancelar-cliente" class="btn-cancelar">Cancelar</button>
        </div>
    </div>
    <script src="assets/js/cadastro_clientes.js"></script>
</body>

</html>