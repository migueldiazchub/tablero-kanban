<?php
session_start();
require "common.php";

try {
    $username = $password = "";
    $username = testInput($_POST["username"]);
    $password = htmlspecialchars(stripslashes($_POST["password"]));
    $confirmPassword = htmlspecialchars(stripslashes($_POST["confirmpassword"]));

    $userList = json_decode(getFile("../data/users.json"));
    foreach ($userList as $user) {
        if ($user->username === $username) {
            throw new Exception("El usuario ya existe");
        }
    }
    if ($password !== $confirmPassword) {
        throw new Exception("Las contraseñas no coinciden");
    }

    $newUserData = array("username" => $username, "password" => $password);
    $userList[] = $newUserData;
    $userList = json_encode($userList);
    writeFile("../data/users.json", $userList);
    $_SESSION["username"] = $username;
    header("Location: /src/board.php");
} catch (Exception $e) {
    echo $e->getMessage();
    echo "<button onclick='back()'>volver</button>";
}
?>

<script>
    function back() {
        window.location.href = "/";
    }
</script>