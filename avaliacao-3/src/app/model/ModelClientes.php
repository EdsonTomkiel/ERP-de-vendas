<?php
require_once('../app/queriesDB.php');

function buscarDadosClientesPaginacao($nome = null, $situacao = null, $pagina = 1, $itensPorPagina = 10): array {
    $queryDB = new QueriesDB();
    $offset = ($pagina - 1) * $itensPorPagina;

    $sqlTotal = 'SELECT COUNT(*) as totalRegistros FROM clientes WHERE 1';
    $sql = 'SELECT * FROM clientes WHERE 1';

    if ($nome !== null) {
        $nomeLike = " LIKE '%$nome%'";
        $sqlTotal .= " AND nome $nomeLike";
        $sql .= " AND nome $nomeLike";
    }

    if ($situacao !== null) {
        if ($situacao === 'Ativo' || $situacao === 'Inativo') {
            $situacaoParam = ($situacao === 'Ativo') ? 'A' : 'I';
            $sqlTotal .= " AND situacao = '$situacaoParam'";
            $sql .= " AND situacao = '$situacaoParam'";
        }
    }

    $sql .= " ORDER BY dataCriacao DESC";


    $sql .= " LIMIT $itensPorPagina OFFSET $offset";

    $totalRegistrosResult = $queryDB->getAll($sqlTotal);
    $totalRegistros = isset($totalRegistrosResult[0]['totalRegistros']) ? $totalRegistrosResult[0]['totalRegistros'] : 0;

    $dados = $queryDB->getAll($sql);

    return [
        'totalRegistros' => $totalRegistros,
        'dados' => $dados
    ];
}

function gravarDadosCliente(array $dados): array
{

    $queryDB = new QueriesDB();

    $execute = $queryDB->insert('INSERT INTO clientes (nome, situacao, email, telefone, endereco, cep, numero, descricao) VALUES (
        "' . $dados['nome'] . '",
        "' . $dados['situacao'] . '",
        "' . $dados['email'] . '",
        "' . $dados['telefone'] . '",
        "' . $dados['endereco'] . '",
        "' . $dados['cep'] . '",
        "' . $dados['numero'] . '",
        "' . $dados['descricao'] . '"
    )');

    return ['id' => $execute];
}

function excluirCliente(array $ids): void
{
    $queryDB = new QueriesDB();

    if (empty($ids)) {
        echo json_encode([
            'tipo' => 'error',
            'mensagem' => 'Nenhum ID de cliente fornecido na solicitação.',
        ]);
        return;
    }

    foreach ($ids as $id) {
        if (!empty($id)) {
            $query = "DELETE FROM clientes WHERE id = " . $id;
            $queryDB->delete($query);
        } else {
            echo json_encode([
                'tipo' => 'error',
                'mensagem' => 'ID do cliente inválido fornecido na solicitação.',
            ]);
            return;
        }
    }

    echo json_encode([
        'tipo' => 'success',
        'mensagem' => 'Cliente(s) excluído(s) com sucesso.',
    ]);
}

function validarInsercaoCliente($nome, $id = null): array
{
    $queryDB = new QueriesDB();
    
    $condicaoId = ($id !== null) ? " AND id != $id" : '';

    $existeNome = $queryDB->getAll("SELECT nome FROM clientes WHERE nome = '$nome'$condicaoId");

    if (!empty($existeNome)) {
        return [
            'success' => false,
            'message' => 'Erro ao salvar cliente. O nome já existe no banco de dados.',
        ];
    }

    return [
        'success' => true,
    ];
}

function atualizarCliente(array $dados): bool
{
    $queryDB = new QueriesDB();

    $update = "UPDATE clientes SET 
        nome = '" . $dados['nome'] . "', 
        situacao = '" . $dados['situacao'] . "', 
        telefone = '" . $dados['telefone'] . "',
        email = '" . $dados['email'] . "',  
        endereco = '" . $dados['endereco'] . "', 
        cep = '" . $dados['cep'] . "', 
        numero = '" . $dados['numero'] . "', 
        descricao = '" . $dados['descricao'] . "' 
        WHERE id = " . $dados['id'];

    $queryDB->update($update);

    return true;
}

function buscarClientePorId($id) {
    $queryDB = new QueriesDB();
    $cliente = $queryDB->getAll('SELECT * FROM clientes WHERE id=' . $id);

    return $cliente;
}
