<?php
$method = $_SERVER['REQUEST_METHOD'];

if ($method == 'GET') {
    function buscarQuantidadePedidos(): void
    {
        getTotalPedidos();
    }

    buscarQuantidadePedidos();
}

if ($method == 'GET') {
    function buscarQuantidadeProdutos(): void
    {
        getTotalProdutos();
    }

    buscarQuantidadeProdutos();
}
