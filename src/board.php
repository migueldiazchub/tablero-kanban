<?php
session_start();
require "../lib/common.php";

if (!isset($_SESSION["username"])) {
  header("HTTP/1.1 401 Unauthorized");
  exit;
}

$projectList = json_decode(getFile("../data/projectList.json"));
$ownedProjects = [];
$guestProjects = [];
$currentProject = "";
$isOwner = null;
foreach ($projectList as $project) {
  if (isset($_GET["owner"]) && isset($_GET["pname"])) {
    if ($project->owner === $_GET["owner"] && $project->project_name === $_GET["pname"]) {
      $currentProject = $project;
      $isOwner = false;
      if ($project->owner === $_SESSION["username"]) {
        $isOwner = true;
      }
    }
  }

  if ($project->owner === $_SESSION["username"]) {
    $ownedProjects[] = $project->project_name;
  }

  if (in_array($_SESSION["username"], $project->guests)) {
    $guestProjects[] = ["owner" => $project->owner, "pname" => $project->project_name];
  }
}
?>

<!doctype html>
<html lang="en">

<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Tablero</title>
  <link rel="stylesheet" href="/src/css/style.css" />
  <link
    rel="stylesheet"
    href="https://fonts.googleapis.com/css?family=Inter" />
</head>

<body>
  <header>
    Kanban
    <?php
    if ($isOwner === false) {
      echo "Modo invitado, no se pueden cambiar las tarjetas de sitio";
    }
    ?>
    <nav>
      <button class="newproject-start">Crear proyecto</button>
      <?php
      if ($isOwner) {
        echo '<button class="newcard-start">Crear tarjeta</button>' . PHP_EOL;
        echo '<button class="invite-menu-toggle">Ver invitados</button>';
      }
      ?>
      <button class="logout">Cerrar sesión</button>
    </nav>
  </header>
  <main class="empty <?php if ($currentProject !== "") {
                        echo 'hidden';
                      } ?>">
    <h2>No hay ningún proyecto abierto</h2>
    <p>Puedes crear uno nuevo o abrir uno existente desde el panel derecho</p>
  </main>
  <main class="board <?php if ($currentProject === "") {
                        echo 'hidden';
                      } ?>">
    <section class="board-section idea-section">
      <h2 class="section-header">Idea</h2>
      <div class="section-content"></div>
    </section>
    <section class="board-section todo-section">
      <h2 class="section-header">To do</h2>
      <div class="section-content"></div>
    </section>
    <section class="board-section doing-section">
      <h2 class="section-header">Doing</h2>
      <div class="section-content"></div>
    </section>
    <section class="board-section done-section">
      <h2 class="section-header">Done</h2>
      <div class="section-content"></div>
    </section>
  </main>

  <!-- Menú lateral para cambiar de tablero -->
  <section>
    <div class="drawer-control"></div>
    <div class="selection-drawer">
      <h2 class="selection-header">Proyectos</h2>
      <hr />
      <div class="selection-content">
        <nav class="ownership-control">
          <button class="toggle-owned ownership-toggle <?php if ($isOwner !== false) echo 'ownership-selected' ?>">
            Proyectos propios
          </button>
          <button class="toggle-guest ownership-toggle <?php if ($isOwner === false) echo 'ownership-selected' ?>">
            Proyectos compartidos
          </button>
        </nav>
        <section class="owned-project-list project-list <?php if ($isOwner === false) echo 'hidden' ?>">
          <?php
          if (count($ownedProjects) === 0) {
            echo "<p>No hay proyectos</p>";
          } else {
            foreach ($ownedProjects as $project) {
              echo '<a href="/src/board.php?owner=' . $_SESSION["username"] . '&pname=' . $project . '">
                <article class="project">
                <h3 class="project-name">' . $project . '</h3>
                </article>
                </a>';
            }
          }
          ?>
        </section>
        <section class="guest-project-list project-list <?php if ($isOwner !== false) echo 'hidden' ?>">
          <?php
          if (count($guestProjects) === 0) {
            echo "<p>No hay proyectos</p>";
          } else {
            foreach ($guestProjects as $project) {
              echo '<a href="/src/board.php?owner=' . $project["owner"] . '&pname=' . $project["pname"] . '">
                    <article class="project">
                      <h3 class="project-name">' . $project["pname"] . '</h3>
                      <p>Propietario: ' . $project["owner"] . '</p>
                    </article>
                  </a>';
            }
          }

          ?>
        </section>
      </div>
    </div>
  </section>

  <!-- Popup para crear idea -->
  <dialog class="card-creation-popup hidden">
    <h2>Crear idea</h2>
    <form class="card-creation-form">
      <label class="newcard-label">
        Título
        <input
          class="newcard-input"
          name="newtitle"
          type="text"
          maxlength="100"
          placeholder="Nombre de la idea"
          required />
      </label>
      <label class="newcard-label">
        Descripción
        <textarea
          class="newcard-input"
          name="newdesc"
          type="text"
          maxlength="500"
          placeholder="Descripción corta"
          required></textarea>
      </label>
    </form>
    <form class="tasklist-form">
      <ul class="newcard-tasklist"></ul>
      <button class="newcard-add-task" type="button">Añadir tarea</button>
    </form>
    <div>
      <button class="newcard-confirm newcard-button" type="button">
        Añadir idea
      </button>
      <button class="newcard-cancel newcard-button" type="button">
        Cancelar
      </button>
    </div>
  </dialog>

  <!-- Popup para crear proyecto -->
  <dialog class="project-creation-popup hidden">
    <h2>Nuevo proyecto</h2>
    <form class="project-creation-form">
      <label class="newproject-label">
        Título
        <input
          class="newproject-input"
          name="newproject"
          type="text"
          maxlength="100"
          placeholder="Nombre del proyecto"
          required />
      </label>
    </form>
    <div>
      <button class="newproject-confirm newproject-button" type="button">
        Crear proyecto
      </button>
      <button class="newproject-cancel newproject-button" type="button">
        Cancelar
      </button>
    </div>
  </dialog>

  <!-- Ventana de invitados -->
  <dialog class="invited-menu-popup hidden">
    <h2>Invitados</h2>
    <ul class="invited-list">
      <?php
      if ($isOwner) {
        foreach ($currentProject->guests as $guest) {
          echo '<li class="invited-guest">
            <p>' . $guest . '</p>
            <button class="invited-guest-remove">Quitar</button>
          </li>';
        }
      }
      ?>
    </ul>
    <form class="invitation-form hidden">
      <input
        class="invite-input"
        name="invited"
        type="text"
        maxlength="100"
        placeholder="Nombre del usuario invitado"
        required />
      <div>
        <button class="newinvite-confirm" type="button">Invitar</button>
        <button class="newinvite-cancel" type="button">Cancelar</button>
      </div>
    </form>
    <div>
      <button class="invited-add" type="button">
        Añadir invitado
      </button>
      <button class="invited-close" type="button">
        Cerrar
      </button>
    </div>
  </dialog>
  <script src="/src/scripts/script.js"></script>
  <?php
  if ($isOwner) {
    echo '<script src="https://cdn.jsdelivr.net/npm/sortablejs@latest/Sortable.min.js"></script>';
    echo '<script src="/src/scripts/draggable.js"></script>';
  }
  ?>
</body>

</html>

<!-- 
<article class="card">
  <h2>Título</h2>
  <p>Mondongo mondongo mondongo</p>
  <hr />
  <ul>
    <li>
      <label>
        Es verdad
        <input name="task" type="checkbox" />
      </label>
    </li>
    <li>
      <label>
        No
        <input name="task" type="checkbox" />
      </label>
    </li>
  </ul>
  <button class="card-delete-button">Borrar</button>
</article>
-->