<?php
    include('../app/configProdutos.php');
    include('header.php');
?>

<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro de Produtos</title>
    <link rel="stylesheet" href="assets/css/cadastro_produtos.css">
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/toastify-js/src/toastify.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/toastify-js"></script>
</head>

<body>

    <div id="app">
        <h1>Cadastro de Produtos</h1>

        <div id="produtoForm">
            <div class="input-container">
                <div class="form-group">
                    <label for="nome">Nome:</label>
                    <input type="text" id="nome" required>
                </div>

                <div class="form-group">
                    <label for="codigo_sku">Código(SKU):</label>
                    <input type="text" id="codigo_sku">
                </div>

                <div class="form-group-situacao">
                    <label for="situacao">Situação:</label>
                    <select id="situacao" name="situacao">
                        <option value="Ativo">Ativo</option>
                        <option value="Inativo">Inativo</option>
                    </select>
                </div>
            </div>

            <div class="form-group">
                <label for="descricao">Descrição:</label>
                <textarea id="descricao" name="descricao"></textarea>
            </div>

            <div class="input-container">
                <div class="form-group">
                    <label for="unidade">Unidade:</label>
                    <input type="text" id="unidade" name="unidade">
                </div>

                <div class="form-group">
                    <label for="preco">Preço:</label>
                    <input type="text" id="preco">
                </div>
            
                <button type="button" id="submitButton-salvar-produto" class="btn-salvar">Salvar Produto</button>
                <button type="button" id="submitButton-cancelar-produto" class="btn-cancelar">Cancelar</a>
        </div>
    </div>
    <script src="assets/js/cadastro_produtos.js"></script>
</body>

</html>