<?php
session_start();
require "common.php";

function authenticate($username, $password)
{
    $usersFile = fopen("../data/users.json", "r");
    $userList = json_decode(fread($usersFile, filesize("../data/users.json")));
    fclose($usersFile);

    $userFound = false;
    foreach ($userList as $user) {
        if ($user->username == $username && $user->password == $password) {
            $userFound = true;
            $_SESSION["username"] = $user->username;
            break;
        }
    }
    return $userFound;
}

function clearLoginAttempt()
{
    unset($_POST["username"]);
    unset($_POST["password"]);
}

$username = $password = "";
$username = testInput($_POST["username"]);
$password = testInput($_POST["password"]);

if (authenticate($username, $password)) {
    clearLoginAttempt();
    $_SESSION["loggedIn"] = true;
    header("Location: /src/board.php");
} else {
    clearLoginAttempt();
    echo "User not found";
    echo "<button onclick='back()'>volver</button>";
}
?>

<script>
    function back() {
        window.location.href = "/";
    }
</script>