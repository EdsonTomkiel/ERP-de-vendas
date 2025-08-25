<?php
$method = $_SERVER['REQUEST_METHOD'];

if ($method == 'GET') {
    if (isset($_GET['buscar'])) {
        if ($_GET['buscar'] == 'todos') {
            $nome = isset($_GET['nome']) ? $_GET['nome'] : null;
            $situacao = isset($_GET['situacao']) ? $_GET['situacao'] : null;
            $ordenacao = isset($_GET['ordenacao']) ? $_GET['ordenacao'] : null;
            $pagina = isset($_GET['page']) ? $_GET['page'] : 1;
            $itensPorPagina = isset($_GET['itensPorPagina']) ? $_GET['itensPorPagina'] : 10;
            buscarProdutosPaginacao($nome, $situacao, $ordenacao, $pagina, $itensPorPagina);
        }
    }
}

function buscarProdutosPaginacao($nome = null, $situacao = null, $ordenacao = null, $pagina = 1, $itensPorPagina = 10): void {
    $dadosPaginados = buscarDadosProdutosPaginacao($nome, $situacao, $ordenacao, $pagina, $itensPorPagina);

    if (isset($dadosPaginados['totalRegistros'])) {
        $totalRegistros = $dadosPaginados['totalRegistros'];
        $totalPaginas = ceil($totalRegistros / $itensPorPagina);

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

if ($method === 'POST') {
    function gravarProduto(): void
    {
        $nome = $_POST['nome'];
        $situacao = $_POST['situacao'] == 'Ativo' ? 'A' : 'I';
        $descricao = $_POST['descricao'];
        $unidade = $_POST['unidadeMedida'];
        $preco = str_replace(',', '.', $_POST['preco']);

        if ($preco <= 0) {
            echo json_encode([
                'tipo' => 'error',
                'mensagem' => 'O preço deve ser maior que zero.',
            ]);
            exit();
        }

        $id = isset($_GET['id']) ? $_GET['id'] : null;

        if ($id !== null) {
            $modelResultado = validarInsercaoProduto($nome, $id);

            if (!$modelResultado['success']) {
                echo json_encode([
                    'tipo' => 'error',
                    'mensagem' => $modelResultado['message'],
                ]);
                exit();
            }

            $produto = [
                'id' => $id,
                'nome' => $nome,
                'situacao' => $situacao,
                'descricao' => $descricao,
                'unidadeMedida' => $unidade,
                'preco' => $preco
            ];

            atualizarProduto($produto);

            echo json_encode([
                'tipo' => 'success',
                'mensagem' => 'Produto atualizado com sucesso',
            ]);
        } else {
            $modelResultado = validarInsercaoProduto($nome);

            if ($modelResultado['success']) {
                $produto = [
                    'nome' => $nome,
                    'situacao' => $situacao,
                    'descricao' => $descricao,
                    'unidadeMedida' => $unidade,
                    'preco' => $preco
                ];

                $resultado = gravarDadosProduto($produto);

                echo json_encode([
                    'tipo' => 'success',
                    'mensagem' => 'Produto N° ' . $resultado['id'] . ' salvo com sucesso',
                ]);
            } else {
                echo json_encode([
                    'tipo' => 'error',
                    'mensagem' => $modelResultado['message'],
                ]);
            }
        }
        exit();
    }

    gravarProduto();
}
    
if ($method === 'DELETE') {
    if (isset($_GET['id'])) {
        $id = $_GET['id'];

        if (verificarVendaAssociada($id)) {
            echo json_encode([
                'tipo' => 'error',
                'mensagem' => 'Não é possível excluir o produto, pois está associado a uma venda.',
            ]);
        } else {
            excluirProduto([$id]);

            echo json_encode([
                'tipo' => 'success',
                'mensagem' => 'Produto(s) excluído(s) com sucesso.',
            ]);
        }

        exit();
    }
}

if ($method == 'GET' && isset($_GET['id'])) {
    function buscarProduto(): void {
        $id = $_GET['id'];
        $produto = buscarProdutoPorId($id);

        echo json_encode([
            'dados' => $produto
        ]);
        
        exit();
    }

    buscarProduto();
}