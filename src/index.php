<?php
?>

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Page Title</title>
    <link rel="stylesheet" href="/src/css/style.css" />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css?family=Inter"
    />
  </head>
  <body>
    <header>
      Kanban
      <button class="newcard-start">Crear</button>
    </header>
    <main class="board">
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
    <section>
      <div class="drawer-control"></div>
      <div class="selection-drawer"></div>
    </section>

    <!-- Popup para crear idea -->
    <section class="card-creation-popup hidden">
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
            required
          />
        </label>
        <label class="newcard-label">
          Descripción
          <textarea
            class="newcard-input"
            name="newdesc"
            type="text"
            maxlength="500"
            placeholder="Descripción corta"
            required
          ></textarea>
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
    </section>
    <script src="/src/scripts/script.js"></script>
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
