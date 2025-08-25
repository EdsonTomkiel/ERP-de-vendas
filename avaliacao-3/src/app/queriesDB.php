<?php
require_once('connectionDB.php');

class QueriesDB {
    private $conn;

    private function getConnection(): PDO {
        if ($this->conn === null) {
            $connectionDB = new ConnectionDB();
            $this->conn = $connectionDB->connect();

            if ($this->conn === null) {
                throw new Exception("Erro ao estabelecer a conexão com o banco de dados.");
            }
        }

        return $this->conn;
    }

    public function getAll(string $query): array {
        $stmt = $this->getConnection()->query($query);
        $dados = $stmt->fetchAll();

        $this->closeConnection();

        return $dados;
    }

    public function insert(string $query): int {
        $stmt = $this->getConnection()->prepare($query);
        $stmt->execute();
        $id = $this->getConnection()->lastInsertId();

        $this->closeConnection();

        return $id;
    }

    public function delete(string $query): int {
        $stmt = $this->getConnection()->prepare($query);
        $result = $stmt->execute();
        $this->closeConnection();
        return $result;
    }

    public function update(string $dados): bool {
        $stmt = $this->getConnection()->prepare($dados);
        $executed = $stmt->execute();

        $this->closeConnection();

        return $executed;
    }

    public function select(string $query): array {
        $stmt = $this->getConnection()->query($query);
        $dados = $stmt->fetchAll();

        return $dados;
    }

    private function closeConnection(): void {
        $this->conn = null;
    }
}


