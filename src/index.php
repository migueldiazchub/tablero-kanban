<?php
session_start();
?>

<!DOCTYPE html>
<html lang='en'>

<head>
    <meta charset='utf-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1'>
    <title>Page Title</title>
    <link rel='stylesheet' href='/src/css/style.css'>
    <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css?family=Inter" />
</head>

<body>
    <main class="login-content">
        <form class="login-form" action="/lib/login.php" method="post">
            <label class="login-label">
                Nombre de usuario:
                <input
                    class="login-input"
                    name="username"
                    type="text"
                    placeholder="Escribe tu nombre de usuario..."
                    required />
            </label>
            <label class="login-label">
                Contraseña:
                <input
                    class="login-input"
                    name="password"
                    type="password"
                    placeholder="Escribe tu contraseña..."
                    required />
            </label>
            <input
                id="login-submit"
                class="login-input"
                type="submit"
                value="Iniciar sesión" />
        </form>
        <form class="login-form" action="/lib/signup.php" method="post">
            <label class="login-label">
                Nombre de usuario:
                <input
                    class="login-input"
                    name="username"
                    type="text"
                    placeholder="Escoge tu nombre de usuario..."
                    required />
            </label>
            <label class="login-label">
                Correo electrónico:
                <input
                    class="login-input"
                    name="email"
                    type="text"
                    placeholder="Escribe tu correo electrónico..."
                    required />
            </label>
            <label class="login-label">
                Contraseña:
                <input
                    class="login-input"
                    name="password"
                    type="password"
                    placeholder="Escribe tu contraseña..."
                    required />
            </label>
            <label class="login-label">
                Confirmar contraseña:
                <input
                    class="login-input"
                    type="password"
                    placeholder="Escribe tu contraseña de nuevo..."
                    required />
            </label>
            <input
                id="login-submit"
                class="login-input"
                type="submit"
                value="Registrarse" />
        </form>
</body>

</html>