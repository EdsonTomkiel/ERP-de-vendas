CREATE SCHEMA IF NOT EXISTS `devpool_erp` DEFAULT CHARACTER SET utf8 COLLATE utf8_unicode_ci;
USE `devpool_erp`;

CREATE TABLE IF NOT EXISTS `devpool_erp`.`exemplo` (
	`id` INT(11) NOT NULL AUTO_INCREMENT,
	`nome` VARCHAR(255) NOT NULL,
	`dataCriacao` DATETIME NULL DEFAULT CURRENT_TIMESTAMP(),
	PRIMARY KEY (`id`));

CREATE TABLE IF NOT EXISTS `devpool_erp`.`produtos` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(255) NOT NULL,
	`descricao` TEXT NULL,
    `preco` DECIMAL(11, 2) NOT NULL,
    `unidadeMedida` VARCHAR(50) NULL,
    `situacao` CHAR(1) NOT NULL,
    PRIMARY KEY (`id`));

CREATE TABLE IF NOT EXISTS `devpool_erp`.`vendas` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `nomeCliente` VARCHAR(255) NOT NULL,
    `dataVenda` DATE NOT NULL,
    `subtotal` DECIMAL(11, 2) NOT NULL,
    `percentualDesconto` INT(3) NOT NULL,
    `totalComDesconto` DECIMAL(11, 2) NOT NULL,
    PRIMARY KEY (`id`));

CREATE TABLE IF NOT EXISTS `devpool_erp`.`venda_item` (
    `id` INT(11) NOT NULL AUTO_INCREMENT,
    `idVenda` INT NOT NULL,
    `idProduto` INT NOT NULL,
    `quantidade` INT NOT NULL,
    `preco` DECIMAL(11, 2) NOT NULL,
    PRIMARY KEY (`id`),
    FOREIGN KEY (`idVenda`) REFERENCES `vendas`(`id`),
    FOREIGN KEY (`idProduto`) REFERENCES `produtos`(`id`));

CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    situacao VARCHAR(1) NOT NULL,
    email VARCHAR(255),
    telefone VARCHAR(15),
    endereco VARCHAR(255),
    descricao VARCHAR(255),
    cep VARCHAR(10),
    numero INT
);

ALTER TABLE vendas ADD COLUMN dataCriacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE clientes ADD COLUMN dataCriacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE produtos ADD COLUMN dataCriacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP;


SELECT COUNT(*) AS totalPedidos FROM pedidos;

SELECT COUNT(*) AS totalProdutos FROM produtos;

