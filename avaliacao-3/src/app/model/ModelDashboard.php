<?php
require_once('../app/queriesDB.php');

function getTotalPedidos(): int {
        
        $queriesDB = new QueriesDB();

        $dadosPedidos = $queriesDB->getAll('SELECT COUNT(*) AS totalPedidos FROM vendas');
        return $dadosPedidos[0]['totalPedidos'] ?? 0;
    }

function getTotalProdutos(): int {
        $queriesDB = new QueriesDB();

        $dadosProdutos = $queriesDB->getAll('SELECT COUNT(*) AS totalProdutos FROM produtos');
        return $dadosProdutos[0]['totalProdutos'] ?? 0;
    }

    
function getTotalClientes(): int {
        
        $queriesDB = new QueriesDB();

        $dadosPedidos = $queriesDB->getAll('SELECT COUNT(*) AS totalClientes FROM clientes');
        return $dadosPedidos[0]['totalClientes'] ?? 0;
    }