<?php
$method = $_SERVER['REQUEST_METHOD'];

if ($method == 'GET') {
    if (isset($_GET['buscar'])) {
        if ($_GET['buscar'] == 'todos') {
            $nome = isset($_GET['nome']) ? $_GET['nome'] : null;
            $ordenacao = isset($_GET['ordenacao']) ? $_GET['ordenacao'] : null;
            $dataInicial = isset($_GET['dataInicial']) ? $_GET['dataInicial'] : null;
            $dataFinal = isset($_GET['dataFinal']) ? $_GET['dataFinal'] : null;
            $pagina = isset($_GET['page']) ? $_GET['page'] : 1;
            $PedidosPorPagina = isset($_GET['PedidosPorPagina']) ? $_GET['PedidosPorPagina'] : 10;

            buscarPedidosPaginacao($nome, $ordenacao, $dataInicial, $dataFinal, $pagina, $PedidosPorPagina);
        }
    }
}
function buscarPedidosPaginacao($nome = null, $ordenacao = null, $dataInicial = null, $dataFinal = null, $pagina, $PedidosPorPagina): void
{
    $dadosPaginados = buscarDadosPedidosPaginacao($nome, $ordenacao, $dataInicial, $dataFinal, $pagina, $PedidosPorPagina);

    if (isset($dadosPaginados['totalRegistros'])) {
        $totalRegistros = $dadosPaginados['totalRegistros'];
        $totalPaginas = ceil($totalRegistros / $PedidosPorPagina);

        echo json_encode([
            'totalRegistros' => $totalRegistros,
            'totalPaginas' => $totalPaginas,
            'dados' => $dadosPaginados['dados']
        ]);
    } else {
        echo json_encode([
            'totalRegistros' => 0,
            'totalPaginas' => 0,
            'dados' => []
        ]);
    }
    exit();
}

if ($method == 'GET' && isset($_GET['id'])) {
    function buscarPedido(): void
    {
        $id = $_GET['id'];
        $pedido = buscarPedidoPorId($id);

        echo json_encode([
            'dados' => $pedido
        ]);

        exit();
    }

    buscarPedido();
}

if ($method === 'DELETE') {
    if (isset($_GET['id'])) {
        $id = $_GET['id'];

        excluirItensPedido([$id]);

        excluirPedido([$id]);

        exit();
    }
}

if ($method === 'POST') {
    function gravarPedido(): int
    {
        if (!isset($_POST['nome'])) {
            echo json_encode([
                'tipo' => 'fail',
                'mensagem' => 'Nome não informado!'
            ]);
            exit();
        }

        $nomeCliente = $_POST['nome'];
        $dataPedido = $_POST['dataPedido'];
        $subtotal = $_POST['subTotalPedido'];
        $desconto = $_POST['desconto'];
        $totalPedido = $_POST['totalPedido'];
        $itens = json_decode($_POST['produtos'], true);

        foreach ($itens as $item) {
            if ($item['quantidade'] <= 0) {
                echo json_encode([
                    'tipo' => 'fail',
                    'mensagem' => 'A quantidade do item ' . $item['nome'] . ' deve ser maior que zero!',
                ]);
                exit();
            }
            
            if ($item['preco'] < 0) {
                echo json_encode([
                    'tipo' => 'fail',
                    'mensagem' => 'O preço do item ' . $item['nome'] . ' deve ser maior ou igual a zero!',
                ]);
                exit();
            }
        }

        $id = isset($_GET['id']) ? $_GET['id'] : null;

        if ($id) {
            $result = atualizarDadosPedido([
                'nome' => $nomeCliente,
                'dataPedido' => $dataPedido,
                'subTotalPedido' => $subtotal,
                'desconto' => $desconto,
                'totalPedido' => $totalPedido,
                'id' => $id
            ]);

            return $id;

            echo json_encode([
                'tipo' => 'success',
                'mensagem' => 'Pedido atualizado com sucesso!'
            ]);
        } else {
            $result = gravarDadosPedido([
                'nome' => $nomeCliente,
                'dataPedido' => $dataPedido,
                'subTotalPedido' => $subtotal,
                'desconto' => $desconto,
                'totalPedido' => $totalPedido,
            ]);

            return isset($result["id"]) ? intval($result['id']) : 0;
        }
    }

    function gravarOuAtualizarItensVenda(int $idVenda, array $itens): void
    {
        if ($idVenda) {
            removerItensVenda($idVenda);
        }

        foreach ($itens as $item) {
            if ($item['quantidade'] > 0) {
                gravarDadosVendaItem([
                    'idVenda' => $idVenda,
                    'idProduto' => $item['id'],
                    'quantidade' => $item['quantidade'],
                    'nome' => $item['nome'],
                    'preco' => $item['preco'],
                ]);
            }
        }
    }

    $idVenda = gravarPedido();

    if ($idVenda) {
        gravarOuAtualizarItensVenda($idVenda, json_decode($_POST['produtos'], true));
        echo json_encode([
            'tipo' => 'success',
            'mensagem' => 'Pedido salvo com sucesso!',
        ]);
        exit();
    }

    exit();
}
