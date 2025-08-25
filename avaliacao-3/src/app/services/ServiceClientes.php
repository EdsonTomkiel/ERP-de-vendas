<?php
$method = $_SERVER['REQUEST_METHOD'];

if ($method == 'GET') {
    if (isset($_GET['buscar'])) {
        if ($_GET['buscar'] == 'todos') {
            $nome = isset($_GET['nome']) ? $_GET['nome'] : null;
            $situacao = isset($_GET['situacao']) ? $_GET['situacao'] : null;
            $pagina = isset($_GET['page']) ? $_GET['page'] : 1;
            $itensPorPagina = isset($_GET['itensPorPagina']) ? $_GET['itensPorPagina'] : 10;
            buscarClientesPaginacao($nome, $situacao, $pagina, $itensPorPagina);
        }
    }
}

function buscarClientesPaginacao($nome = null, $situacao = null, $pagina = 1, $itensPorPagina = 10): void
{
    $dadosPaginados = buscarDadosClientesPaginacao($nome, $situacao, $pagina, $itensPorPagina);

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
    function gravarCliente(): void
    {
        $nome = $_POST['nome'];
        $situacao = $_POST['situacao'] == 'Ativo' ? 'A' : 'I';
        $email = $_POST['email'];
        $telefone = $_POST['telefone'];
        $endereco = $_POST['endereco'];
        $cep = $_POST['cep'];
        $numero = $_POST['numero'];
        $descricao = $_POST['descricao'];

        $id = isset($_GET['id']) ? intval($_GET['id']) : null; 

        if ($id !== null) {
            $modelResultado = validarInsercaoCliente($nome, $id);

            if (!$modelResultado['success']) {
                echo json_encode([
                    'tipo' => 'error',
                    'mensagem' => $modelResultado['message'],
                ]);
                exit();
            }

            $cliente = [
                'id' => $id,
                'nome' => $nome,
                'situacao' => $situacao,
                'email' => $email,
                'telefone' => $telefone,
                'endereco' => $endereco,
                'cep' => $cep,
                'numero' => $numero,
                'descricao' => $descricao
            ];

            atualizarCliente($cliente);

            echo json_encode([
                'tipo' => 'success',
                'mensagem' => 'Cliente atualizado com sucesso',
            ]);
        } else {
            $modelResultado = validarInsercaoCliente($nome);

            if ($modelResultado['success']) {
                $cliente = [
                    'nome' => $nome,
                    'situacao' => $situacao,
                    'email' => $email,
                    'telefone' => $telefone,
                    'endereco' => $endereco,
                    'cep' => $cep,
                    'numero' => $numero,
                    'descricao' => $descricao,
                ];

                $resultado = gravarDadosCliente($cliente);

                echo json_encode([
                    'tipo' => 'success',
                    'mensagem' => 'Cliente N° ' . $resultado['id'] . ' salvo com sucesso',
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

    gravarCliente();
}

if ($method === 'DELETE') {
    if (isset($_GET['id'])) {
        $id = $_GET['id'];

        excluirCliente([$id]);

        echo json_encode([
            'tipo' => 'success',
            'mensagem' => 'Cliente(s) excluído(s) com sucesso.',
        ]);
    }

    exit();
}


if ($method == 'GET' && isset($_GET['id'])) {
    function buscarCliente(): void
    {
        $id = $_GET['id'];
        $cliente = buscarClientePorId($id);

        echo json_encode([
            'dados' => $cliente
        ]);

        exit();
    }

    buscarCliente();
}