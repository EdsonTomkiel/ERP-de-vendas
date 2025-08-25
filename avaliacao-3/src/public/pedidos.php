<?php
    include('../app/configPedidos.php');
    include('header.php');
?>


<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pedidos</title>
    <link rel="stylesheet" href="assets/css/pedidos.css">
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.1.0/css/all.min.css">
    <link rel="stylesheet" href="assets/css/pagination.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/toastify-js/src/toastify.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/toastify-js"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@10"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/sweetalert2@10/dist/sweetalert2.min.css">
</head>

<body>
    <div id="app">
        <h1>Pedidos</h1>
        <div class="filtros">
            <input type="text" id="filterText" placeholder="Nome do cliente...">
            <label for="filterOrder">Ordenar por:</label>
            <select id="filterOrder">
                <option value="nome">Nome</option>
                <option value="preco">Preço</option>
            </select>
            <label for="startDate">Data Inicial:</label>
            <input type="date" id="dataInicial" class="datepicker">
            <label for="endDate">Data Final:</label>
            <input type="date" id="dataFinal" class="datepicker">
            <button id="filtrar" class="btn-filtrar"><i class="fas fa-search"></i> Filtrar</button>
        </div>
        <div class="dados">
            <div class="dados-group">
                <div class="button-group"></div>
                <table class="table-dados">
                    <th class="checkbox-cell">
                        <label for="selectAll">
                            <input type="checkbox" id="selectAll">
                        </label>
                    </th>
                    <th>Nome do cliente</th>
                    <th>Data da venda</th>
                    <th>Valor total</th>
                    <tbody class="table-body-pedidos">
                    </tbody>
                </table>
            </div>
        </div>
        <button class='btn-imprimir' title='Imprimir'>
            <img src='assets/images/impressora.png' alt='Ícone de impressora' width='20' height='20'>
        </button>
        <button class='btn-excluir-todos' title='Excluir Selecionados' id='btn-lixeira'>
            <img src='assets/images/lixeira-de-reciclagem.png' alt='Ícone de lixeira' width='20' height='20'>
        </button>
        <a class='btn-incluir-cadastro' href='cadastro_pedidos.php' title='Incluir Cadastro'>Incluir Pedido</a>
    </div>
    
    <nav aria-label="Page navigation" id="pagination" class="noselect">
        <ul class="pagination">
            <li class="disabled">
                <span class="visible-xs visible-sm fas fa-angle-left"></span>
                <span class="hidden-xs hidden-sm" id='anterior'>Anterior</span>
            </li>
            <li>
                <span class="hidden-xs hidden-sm" id='proximo'>Próximo</span>
                <span class="visible-xs visible-sm fas fa-angle-right"></span>
            </li>
        </ul>
        <select id="select" class="select">
        </select>
    </nav>
    <script src="assets/js/pedidos.js"></script>
</body>

</html>