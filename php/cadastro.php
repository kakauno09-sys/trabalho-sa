<?php

error_reporting(E_ALL);
ini_set('display_errors' , 1);

include("conexao.php");

if(isset($_POST['usuario'])){

    //echo "Entrou no cadastro<br>";

    $usuario = $_POST['usuario'];
    $email = $_POST['email'];

    //echo "Usuario: $usuario <br>";
    //echo "Usuario: $email <br>";

    $senha = password_hash(
        $_POST['senha'],
        PASSWORD_DEFAULT
    );

    $sql = "INSERT INTO usuarios
    (usuario, email, senha)

    VALUES

    ('$usuario', '$email', '$senha')";


    if (mysqli_query($conexao, $sql)){
     
        header("Location: ../wavify_home.php");
        exit;
    }
    else{
        echo "erro: " . mysqli_error($conexao);
    }
}
?>

<form method="POST">

    <input type="text"
    name="usuario"
    placeholder="Usuário">

    <input type="email"
    name="email"
    placeholder="Email">

    <input type="password"
    name="senha"
    placeholder="Senha">

    <button type="submit">
        Criar conta
    </button>

</form>
