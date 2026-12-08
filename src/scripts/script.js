let counter = 1;

document.addEventListener("DOMContentLoaded", loadProject);

// Manda una petición GET al php que carga el json del proyecto
async function getProjectJson() {
  const urlParams = new URLSearchParams(document.location.search);
  const url = `/lib/data.php?owner=${urlParams.get("owner")}&pname=${urlParams.get("pname")}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Nope");
    }
    return await response.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}

// Crea una tarjeta por cada objeto correspondiente del json y las introduce en su sección correspondiente
async function loadProject() {
  const projectData = await getProjectJson();
  if (!projectData) {
    alert("Error al cargar el proyecto");
  } else {
    document.querySelector("title").innerHTML = projectData.project_name;
    if (projectData.cards[0] === undefined) {
      // alert("El proyecto está vacío");
    } else {
      const board = {
        idea: document.querySelector(".idea-section"),
        todo: document.querySelector(".todo-section"),
        doing: document.querySelector(".doing-section"),
        done: document.querySelector(".done-section"),
      };

      let projectCards = projectData.cards;
      for (let cardData of projectCards) {
        const card = createCardElement(
          cardData.title,
          cardData.description,
          cardData.tasklist,
        );

        board[cardData.section].children[1].appendChild(card);
      }
    }
  }
}

// Eventos para cambiar entre ver proyectos propios o compartidos en el cajón derecho
document.querySelector(".toggle-owned").addEventListener("click", function () {
  this.classList.add("ownership-selected");
  const content = this.closest("div");
  content.querySelector(".toggle-guest").classList.remove("ownership-selected");
  content.querySelector(".owned-project-list").classList.remove("hidden");
  content.querySelector(".guest-project-list").classList.add("hidden");
});
document.querySelector(".toggle-guest").addEventListener("click", function () {
  this.classList.add("ownership-selected");
  const content = this.closest("div");
  content.querySelector(".toggle-owned").classList.remove("ownership-selected");
  content.querySelector(".guest-project-list").classList.remove("hidden");
  content.querySelector(".owned-project-list").classList.add("hidden");
});

// Cambia entre enseñar el popup de crear tarjeta con blur de fondo o esconder el popup
// No borra los datos introducidos al cancelar pero sí limpia los inputs al introducir
// Este comportamiento se controla en la función addCard();
function toggleAddMenu() {
  document.querySelector("header").classList.toggle("blur");
  document.querySelector("main").classList.toggle("blur");
  document.querySelector(".card-creation-popup").classList.toggle("hidden");
  if (
    document.querySelector(".card-creation-popup").classList.contains("hidden")
  ) {
    document
      .querySelector(".newcard-start")
      .addEventListener("click", toggleAddMenu);
  } else {
    document
      .querySelector(".newcard-start")
      .removeEventListener("click", toggleAddMenu);
  }
}

// Gestión de los eventos relacionados con crear una tarjeta o cancelar la creación
document
  .querySelector(".newcard-start")
  .addEventListener("click", toggleAddMenu);
document.querySelector(".newcard-confirm").addEventListener("click", addCard);
document
  .querySelector(".newcard-cancel")
  .addEventListener("click", toggleAddMenu);

// Evento para crear una tarea dentro de una tarjeta
document.querySelector(".newcard-add-task").addEventListener("click", addTask);

// Genera un input para añadir una tarea a la tarjeta
function addTask(e) {
  const task = document.createElement("li");

  const input = document.createElement("input");
  input.classList.add("newcard-input");
  input.setAttribute("name", "newtask");
  input.setAttribute("type", "text");
  input.setAttribute("maxlength", "80");
  input.setAttribute("placeholder", "Nueva tarea");
  task.appendChild(input);

  const deleteButton = document.createElement("button");
  deleteButton.classList.add("newcard-delete-task");
  deleteButton.setAttribute("type", "button");
  deleteButton.textContent = "Borrar";
  deleteButton.addEventListener("click", deleteTask);
  task.appendChild(deleteButton);

  e.target.previousElementSibling.appendChild(task);
}

// Borra uno de los inputs
function deleteTask(e) {
  e.target.closest("li").remove();
}

// Recibe los datos de una nueva tarea y devuelve un elemento html compuesto
/**
 *
 * @param {String} newtitle
 * @param {String} newdesc
 * @param {String[]} tasklist
 * @returns Element
 */
function createCardElement(newtitle, newdesc, tasklist) {
  // Elemento article contenedor raíz
  const card = document.createElement("article");
  card.classList.add("card");

  // Título y descripción opcional
  const title = document.createElement("h3");
  title.textContent = `${newtitle.trim()} ${counter++}`;
  card.appendChild(title);

  if (newdesc.trim().length > 0) {
    const desc = document.createElement("p");
    desc.textContent = newdesc;
    card.appendChild(desc);
  }

  // Lista de tareas si existe alguna
  if (tasklist.length > 0 && tasklist !== undefined) {
    const taskList = document.createElement("ul");
    // Lee cada tarea recibida pero no la añade si está vacía
    for (let task of tasklist) {
      let check = false;
      // La tarea puede venir de un objeto al cargar, en cuyo caso hay que sacar sus datos
      if (typeof task === "object") {
        check = task.check;
        task = task.task;
      }

      if (task.trim().length > 0) {
        const listItem = document.createElement("li");

        const label = document.createElement("label");
        label.textContent = task;
        const input = document.createElement("input");
        input.setAttribute("name", "task");
        input.setAttribute("type", "checkbox");
        input.checked = check;
        label.appendChild(input);

        listItem.appendChild(label);
        taskList.appendChild(listItem);
      }
    }

    // Última comprobación para no añadir una lista de tareas vacía
    if (taskList.querySelector("li") !== null) {
      card.appendChild(document.createElement("hr"));
      card.appendChild(taskList);
    }
  }

  // Botón para borrar la tarjeta
  const button = document.createElement("button");
  button.textContent = "Borrar";
  button.addEventListener("click", deleteCard);
  card.appendChild(button);

  // card.addEventListener("pointerdown", dragStart);
  // card.addEventListener("pointerup", dragStop);
  return card;
}

// Añade el nuevo elemento tras recibir los datos del formulario y pasarlos a la
// función que lo crea
function addCard() {
  const mainForm = document.querySelector(".card-creation-form");
  const cardDataMain = new FormData(mainForm);

  if (cardDataMain.get("newtitle").trim().length == 0) {
    return;
  }

  const taskForm = document.querySelector(".tasklist-form");
  const cardDataTasks = new FormData(taskForm);

  const card = createCardElement(
    cardDataMain.get("newtitle"),
    cardDataMain.get("newdesc"),
    cardDataTasks.getAll("newtask"),
  );

  mainForm.querySelector("input").value = "";
  mainForm.querySelector("textarea").value = "";

  const cleanTaskList = document.createElement("ul");
  cleanTaskList.classList.add("newcard-tasklist");
  taskForm.replaceChild(cleanTaskList, taskForm.querySelector("ul"));

  document.querySelector(".idea-section").children[1].appendChild(card);
  toggleAddMenu();
}

// Borra una tarjeta
function deleteCard(e) {
  e.target.closest(".card").remove();
}

// function dragStart(e) {
//   e.target.classList.add("dragging");
//   dragMove(e);
//   document.addEventListener("pointermove", dragMove);

//   target.ondragstart = function () {
//     return false;
//   };
// }

// function dragMove(e) {
//   const target = e.target;

//   target.style.left = e.clientX - target.offsetWidth / 2 + "px";
//   target.style.top = e.clientY - target.offsetHeight / 2 + "px";
// }

// function dragStop(e) {
//   e.target.classList.remove("dragging");
//   document.removeEventListener("pointermove", dragMove);
// }
