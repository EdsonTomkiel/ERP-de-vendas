<?php

require_once('../app/queriesDB.php');
function buscarDadosProdutosPaginacao($nome = null, $situacao = null, $ordenacao = null, $pagina = 1, $itensPorPagina = 10): array {
    $queryDB = new QueriesDB();
    $offset = ($pagina - 1) * $itensPorPagina;

    $sqlTotal = 'SELECT COUNT(*) as totalRegistros FROM produtos WHERE 1';
    $sql = 'SELECT * FROM produtos WHERE 1';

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

    if ($ordenacao !== null) {
        switch ($ordenacao) {
            case 'preco':
                $sql .= " ORDER BY preco";
                break;
            case 'nome':
                $sql .= " ORDER BY nome";
                break;
            default:
                break;
        }
    } else {
        $sql .= " ORDER BY dataCriacao DESC";
    }


    $sql .= " LIMIT $itensPorPagina OFFSET $offset";

    $totalRegistrosResult = $queryDB->getAll($sqlTotal);
    $totalRegistros = isset($totalRegistrosResult[0]['totalRegistros']) ? $totalRegistrosResult[0]['totalRegistros'] : 0;

    $dados = $queryDB->getAll($sql);

    return [
        'totalRegistros' => $totalRegistros,
        'dados' => $dados
    ];
}

function gravarDadosProduto(array $dados): array
{

    $queryDB = new QueriesDB();

    $execute = $queryDB->insert('INSERT INTO produtos (descricao, nome, preco, unidadeMedida, situacao) VALUES (
        "' . $dados['descricao'] . '",
        "' . $dados['nome'] . '",
        "' . $dados['preco'] . '",
        "' . $dados['unidadeMedida'] . '",
        "' . $dados['situacao'] . '"
    )');

    return ['id' => $execute];
}

function excluirProduto(array $ids): void
{
    $queryDB = new QueriesDB();

    if (empty($ids)) {
        echo json_encode([
            'tipo' => 'error',
            'mensagem' => 'Nenhum ID de produto fornecido na solicitação.',
        ]);
        return;
    }

    foreach ($ids as $id) {
        if (!empty($id)) {
            
            if (verificarVendaAssociada($id)) {
                echo json_encode([
                    'tipo' => 'error',
                    'mensagem' => 'Não é possível excluir o produto, pois está associado a uma venda.',
                ]);
                return;
            }

            $query = "DELETE FROM produtos WHERE id = " . $id;
            $queryDB->delete($query);
        } else {
            echo json_encode([
                'tipo' => 'error',
                'mensagem' => 'ID do produto inválido fornecido na solicitação.',
            ]);
            return;
        }
    }

    echo json_encode([
        'tipo' => 'success',
        'mensagem' => 'Produto(s) excluído(s) com sucesso.',
    ]);
}
function verificarVendaAssociada($idProduto): bool
{
    $queryDB = new QueriesDB();
    $query = "SELECT COUNT(*) as total FROM venda_item WHERE idProduto = " . $idProduto;
    $resultado = $queryDB->select($query);

    return !empty($resultado) && isset($resultado[0]['total']) && $resultado[0]['total'] > 0;
}

function validarInsercaoProduto($nome, $id = null): array
{
    $queryDB = new QueriesDB();
    
    $condicaoId = ($id !== null) ? " AND id != $id" : '';

    $existeNome = $queryDB->getAll("SELECT nome FROM produtos WHERE nome = '$nome'$condicaoId");

    if (!empty($existeNome)) {
        return [
            'success' => false,
            'message' => 'Erro ao salvar o produto. O nome já existe no banco de dados.',
        ];
    }

    return [
        'success' => true,
    ];
}

function atualizarProduto(array $dados): bool
{
    $queryDB = new QueriesDB();

    $update = "UPDATE produtos SET 
    nome = '" . $dados['nome'] . "', 
    descricao = '" . $dados['descricao'] . "', 
    preco = " . $dados['preco'] . ", 
    unidadeMedida = '" . $dados['unidadeMedida'] . "', 
    situacao = '" . $dados['situacao'] . "' 
    WHERE id = " . $dados['id'];

    $update = $queryDB->update($update);

    return true;
}

function buscarProdutoPorId($id) {
    $queryDB = new QueriesDB();
    $produto = $queryDB->getAll('SELECT * FROM produtos WHERE id=' . $id);

    return $produto;
}
