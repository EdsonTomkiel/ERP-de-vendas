<?php
    include('../app/configPedidos.php');
    include('header.php');
?>

<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro de Pedidos</title>
    <link rel="stylesheet" href="assets/css/cadastro_pedidos.css">
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/toastify-js/src/toastify.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/toastify-js"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/toastify-js/src/toastify.min.css">
    <script src="https://cdn.jsdelivr.net/npm/toastify-js"></script>
</head>

<body>
    <div id="app">
        <h1>Cadastro de Pedidos</h1>
        <div class="botoes">
            <button type="submit" id="submitButton-salvar-pedido" class="btn-salvar-pedido">Salvar Pedido</button>
            <button type="button" id="submitButton-cancelar-pedido" class="btn-cancelar-pedido">Cancelar</button>
        </div>
        <div class="input-container-pedido">
            <div class="form-group-pedido">
                <label for="nomeCliente">Nome do Cliente:</label>
                <input type="text" id="nomeCliente" name="nomeCliente">
            </div>
            <div class="form-group-pedido">
                <label for="dataPedido">Data do Pedido:</label>
                <input type="date" id="dataPedido" name="dataPedido">
            </div>
        </div>
        <table class="tabela-produtos" id="table-produtos">
            <thead class="listagem-produtos">
                <th>Produto</th>
                <th>Preço unitário</th>
                <th>Quantidade</th>
                <th>Excluir</th>
            </thead>
            <tbody class="table-body-pedido" id="table-body-pedido"></tbody>
        </table>
    <div class="input-container-pedido">
        <div class="form-group-pedido">
            <label for="selectProduto" id="selecionar-produto">Selecionar Produto:</label>
            <select id="selectProduto" name="produto">
            </select>
            <button class="btn-incluir-item" id="incluir-item" title="Incluir item">+ Adicionar Item</button>
        </div>
        <div class="input-container-pedido-sub">
            <div class="form-group-pedido-sub">
                <label for="subTotalPedido">Subtotal:</label>
                <input type="number" id="subTotalPedido" name="subTotalPedido" readonly>
            </div>
            <div class="form-group-pedido-sub">
                <label for="desconto">Desconto(%)</label>
                <input type="number" id="desconto" name="desconto">
            </div>
            <div class="form-group-pedido-sub">
                <label for="totalPedido">Preço Total:</label>
                <input type="number" id="totalPedido" name="totalPedido" readonly>
            </div>
        </div>
    </div>
</div>    
    <script src="assets/js/cadastro_pedidos.js"></script>
</body>

</html>