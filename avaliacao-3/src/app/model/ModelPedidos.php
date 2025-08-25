<?php

require_once('../app/queriesDB.php');
function buscarDadosPedidosPaginacao($nome = null, $ordenacao = null, $dataInicial = null, $dataFinal = null, $pagina, $PedidosPorPagina): array {
    $queryDB = new QueriesDB();
    $offset = ($pagina - 1) * $PedidosPorPagina;

    $sqlTotal = 'SELECT COUNT(*) as totalRegistros FROM vendas WHERE 1';
    $sql = 'SELECT *, DATE_FORMAT(dataVenda, "%d-%m-%Y") AS dataVendaFormatada FROM vendas WHERE 1';

    if ($nome !== null) {
        $nomeLike = " LIKE '%$nome%'";
        $sqlTotal .= " AND nomeCliente $nomeLike";
        $sql .= " AND nomeCliente $nomeLike";
    }

    if ($dataInicial !== null && $dataFinal !== null) {
        $sqlTotal .= " AND dataVenda BETWEEN '$dataInicial' AND '$dataFinal'";
        $sql .= " AND dataVenda BETWEEN '$dataInicial' AND '$dataFinal'";
    }
    
    if ($ordenacao !== null) {
        switch ($ordenacao) {
            case 'nome':
                $sql .= " ORDER BY nomeCliente";
                break;
            case 'preco':
                $sql .= " ORDER BY totalComdesconto"; 
                break;
            default:
                break;
        }
    } else {
        $sql .= " ORDER BY dataCriacao DESC";
    }
    
    $sql .= " LIMIT $PedidosPorPagina OFFSET $offset";

    $totalRegistrosResult = $queryDB->getAll($sqlTotal);
    $totalRegistros = isset($totalRegistrosResult[0]['totalRegistros']) ? $totalRegistrosResult[0]['totalRegistros'] : 0;

    $dados = $queryDB->getAll($sql);

    return [
        'totalRegistros' => $totalRegistros,
        'dados' => $dados
    ];
}

function excluirPedido(array $ids): void
{
    $queryDB = new QueriesDB();

    if (empty($ids)) {
        echo json_encode([
            'tipo' => 'error',
            'mensagem' => 'Nenhum ID de pedido fornecido na solicitação.',
        ]);
        return;
    }

    foreach ($ids as $id) {
        if (!empty($id)) {
            $query = "DELETE FROM vendas WHERE id = " . $id;
            $result = $queryDB->delete($query);

            if (!$result) {
                echo json_encode([
                    'tipo' => 'error',
                    'mensagem' => 'Erro ao excluir pedido.',
                ]);
                return;
            }
        } else {
            echo json_encode([
                'tipo' => 'error',
                'mensagem' => 'ID do pedido inválido fornecido na solicitação.',
            ]);
            return;
        }
    }

    echo json_encode([
        'tipo' => 'success',
        'mensagem' => 'Pedido excluído com sucesso.',
    ]);
}
function excluirItensPedido(array $ids): void
{
    $queryDB = new QueriesDB();

    if (empty($ids)) {
        echo json_encode([
            'tipo' => 'error',
            'mensagem' => 'Nenhum ID de pedido fornecido na solicitação.',
        ]);
        return;
    }

    foreach ($ids as $id) {
        if (empty($id)) {
            echo json_encode([
                'tipo' => 'error',
                'mensagem' => 'ID do pedido inválido fornecido na solicitação.',
            ]);
            return;
        }

        $queryItens = "DELETE FROM venda_item WHERE idVenda = " . $id;
        $result = $queryDB->delete($queryItens);

        if (!$result) {
            echo json_encode([
                'tipo' => 'error',
                'mensagem' => 'Erro ao excluir itens do pedido com ID ' . $id,
            ]);
            return;
        }
    }

    echo json_encode([
        'tipo' => 'success',
        'mensagem' => 'Itens do pedido excluídos com sucesso.',
    ]);
}
function gravarDadosPedido(array $dados)
{
    $queryDB = new QueriesDB();

    $execute = $queryDB->insert('INSERT INTO vendas (`nomeCliente`, `dataVenda`, `subtotal`, `percentualDesconto`, `totalComDesconto`) VALUES 
                        (\'' . $dados['nome'] . '\',
                        \'' . $dados['dataPedido'] . '\',
                        \'' . $dados['subTotalPedido'] . '\',
                        \'' . $dados['desconto'] . '\',
                        \'' . $dados['totalPedido'] . '\')');
    return ['id' => $execute];
}

function gravarDadosVendaItem(array $dados)
{
    $queryDB = new QueriesDB();

    $execute = $queryDB->insert('INSERT INTO venda_item (`idVenda`, `idProduto`, `quantidade`, `nome`, `preco`) VALUES 
                        (
                        \'' . $dados['idVenda'] . '\',
                        \'' . $dados['idProduto'] . '\',
                        \'' . $dados['quantidade'] . '\',
                        \'' . $dados['nome'] . '\',
                        \'' . $dados['preco'] . '\')');

    return ['id' => $execute];
}

function buscarPedidoPorId($id)
{
    $queriesDB = new QueriesDB();

    $consultaSQL = 'SELECT vendas.*, venda_item.* FROM vendas
                    LEFT JOIN venda_item ON vendas.id = venda_item.idVenda
                    WHERE vendas.id=' . $id;

    $resultadoPedido = $queriesDB->getAll($consultaSQL);

    return $resultadoPedido;
}

function atualizarDadosPedido(array $dados): bool
{
    $queryDB = new QueriesDB();

    $update = 'UPDATE vendas SET 
        nomeCliente=\'' . $dados['nome'] . '\', 
        dataVenda=\'' . $dados['dataPedido'] . '\', 
        subtotal=' . $dados['subTotalPedido'] . ',
        percentualDesconto=' . $dados['desconto'] . ',
        totalComDesconto=' . $dados['totalPedido'] . ' 
        WHERE id=' . $dados['id'] . ';';

    $updateResult = $queryDB->update($update);

    return $updateResult;
}

function removerItensVenda(int $idVenda): bool
{
    $queryDB = new QueriesDB();

    $delete = "DELETE FROM venda_item WHERE idVenda = $idVenda";

    $deleteResult = $queryDB->delete($delete);

    return $deleteResult;
}
