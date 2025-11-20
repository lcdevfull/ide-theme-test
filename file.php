<?php
/**
 * Arquivo PHP de Teste
 * Objetivo: Testar a colorização de tags PHP, variáveis ($),
 * palavras-chave (function, class, if, echo), strings e comentários.
 */

// Definição de constantes
define('APP_VERSION', '1.0.3');
const MAX_USERS = 500;

// Variáveis e tipos de dados
$page_title = "Página de Teste de Tema";
$is_authenticated = false;
$user_count = 42;
$pi_value = 3.14159;

// Array associativo
$user_config = [
    'username' => 'teste_dev',
    'role' => 'administrator',
    'email' => 'dev@example.com',
    'permissions' => ['read', 'write', 'delete']
];

// Array indexado
$fruits = array("Apple", "Banana", "Cherry");

// Função simples
function greet_user(string $name, bool $is_admin = false): string {
    $greeting = "Olá, " . $name . "! ";
    if ($is_admin) {
        $greeting .= "Você é um administrador.";
    }
    return $greeting;
}

// Estrutura de controle (if/else if/else)
if ($is_authenticated === true) {
    echo "<h2>Bem-vindo, usuário autenticado.</h2>";
} elseif ($user_count > MAX_USERS) {
    echo "<p>Aviso: O limite de usuários foi excedido.</p>";
} else {
    // Uso de string com aspas duplas (para testar interpolação)
    echo "<p>Por favor, faça login. Versão: " . APP_VERSION . "</p>";
}

// Loop foreach
echo "<h3>Permissões de Usuário:</h3>";
echo "<ul>";
foreach ($user_config['permissions'] as $permission) {
    echo "<li>" . ucfirst($permission) . "</li>";
}
echo "</ul>";

// Classe de exemplo
class Product {
    private $name;
    private $price;

    public function __construct(string $name, float $price) {
        $this->name = $name;
        $this->price = $price;
    }

    public function getName(): string {
        return $this->name;
    }

    public function getFormattedPrice(): string {
        return "$" . number_format($this->price, 2);
    }
}

// Criação de instância e chamada de método
$product = new Product("Theme Base", 19.99);
echo "<p>Produto: " . $product->getName() . ", Preço: " . $product->getFormattedPrice() . "</p>";

// Acesso à superglobal $_SERVER
$server_protocol = $_SERVER['SERVER_PROTOCOL'] ?? 'HTTP/1.1';
echo "<p>Protocolo do Servidor: " . $server_protocol . "</p>";

// Switch
$status_code = 200;
switch ($status_code) {
    case 200:
        $message = "OK";
        break;
    case 404:
        $message = "Não Encontrado";
        break;
    default:
        $message = "Erro Desconhecido";
}
echo "<p>Status: " . $status_code . " - " . $message . "</p>";

// Exemplo de string multilinha (heredoc)
$long_text = <<<HTML
    <div class="footer">
        Este é um bloco HTML dentro de uma string PHP.
        A cor da string deve ser clara aqui.
    </div>
HTML;
echo $long_text;

// Fim do bloco PHP
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title><?php echo $page_title; ?></title>
</head>
<body>
    <h1><?php echo greet_user("Theme Creator", true); ?></h1>
    <p>Detalhes do Array: <?php print_r($user_config); ?></p>
</body>
</html>