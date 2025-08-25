<?php
    include 'header.php';
    include('../app/configDashboard.php');
?>

<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="/assets/images/android-chrome-192x192" type="image/x-icon">
    <link rel="stylesheet" href="assets/css/dashboard.css">
    <title>Home</title>
</head>
<body>
    <div id="app">
        <div class="dashboard">
            <div class="info-box">
                <h2>Total de Produtos</h2>
                <p>
                    <?php echo getTotalProdutos(); ?>
                </p>
                <a class="ver-link" href="http://localhost:88/produtos.php">Ver produtos</a>
            </div>
            <div class="info-box">
                <h2>Total de Clientes</h2>
                <p>
                    <?php echo getTotalClientes(); ?>
                </p>
                <a class="ver-link" href="http://localhost:88/clientes.php">Ver clientes</a>
            </div>
            <div class="info-box">
                <h2>Total de Pedidoss</h2>
                <p>
                    <?php echo getTotalPedidos(); ?>
                </p>
                <a class="ver-link" href="http://localhost:88/pedidos.php">Ver pedidos</a>
            </div>
        </div>
    </div>
</body>

</html>

