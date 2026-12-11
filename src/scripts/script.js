document.addEventListener("DOMContentLoaded", loadProject);

// Manda una petición GET al php que carga el json del proyecto
async function getProjectJson() {
  const urlParams = new URLSearchParams(document.location.search);
  const url = `/lib/loadProject.php?owner=${urlParams.get("owner")}&pname=${urlParams.get("pname")}`;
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
  if (!document.location.search) {
    return;
  }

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

// Nuevo evento que se dispara al actualizar algo en el tablón
const update = new Event("update");
document.addEventListener("update", sendCardData);

// POST al php que guarda el json del proyecto
async function sendCardData() {
  const urlParams = new URLSearchParams(document.location.search);
  const fileLocation = `${urlParams.get("owner")}-${urlParams.get("pname")}.json`;
  const cardString = getCurrentCards();
  try {
    const response = await fetch("/lib/saveProject.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ location: fileLocation, cards: cardString }),
    });
    if (!response.ok) {
      throw new Error("Nope");
    }
    console.log(await response.text());
  } catch (err) {
    console.error(err);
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

// Eventos para crear proyecto
document
  .querySelector(".newproject-start")
  .addEventListener("click", toggleProjectMenu);
document
  .querySelector(".newproject-confirm")
  .addEventListener("click", createProject);
document
  .querySelector(".newproject-cancel")
  .addEventListener("click", toggleProjectMenu);

// Control de popup de crear proyecto
function toggleProjectMenu() {
  document.querySelector("header").classList.toggle("blur");
  document.querySelector(".empty").classList.toggle("blur");
  document.querySelector(".board-project-title").classList.toggle("blur");
  document.querySelector(".board").classList.toggle("blur");
  document.querySelector(".project-creation-popup").classList.toggle("hidden");
  if (
    document
      .querySelector(".project-creation-popup")
      .classList.contains("hidden")
  ) {
    document
      .querySelector(".newproject-start")
      .addEventListener("click", toggleProjectMenu);
  } else {
    document
      .querySelector(".newproject-start")
      .removeEventListener("click", toggleProjectMenu);
  }
}

// Creación de un proyecto
async function createProject(e) {
  const newProjectName = e.target
    .closest("dialog")
    .querySelector("input").value;
  try {
    const response = await fetch("/lib/createProject.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        projectName: newProjectName,
      }),
    });
    if (!response.ok) {
      throw new Error("Nope");
    } else {
      window.location.href = await response.text();
    }
  } catch (err) {
    console.error(err);
  }
}

// Eventos relacionados con la lista de invitados
if (document.querySelector(".invite-menu-toggle")) {
  document
    .querySelector(".invite-menu-toggle")
    .addEventListener("click", toggleInviteMenu);
}

document
  .querySelector(".invited-close")
  .addEventListener("click", toggleInviteMenu);

document
  .querySelector(".invited-add")
  .addEventListener("click", toggleNewInvite);
document
  .querySelector(".newinvite-cancel")
  .addEventListener("click", toggleNewInvite);

document
  .querySelector(".newinvite-confirm")
  .addEventListener("click", sendInvite);

document.querySelectorAll(".invited-guest-remove").forEach((el) => {
  el.addEventListener("click", removeInvite);
});

// Popup de menú de invitados
function toggleInviteMenu() {
  document.querySelector("header").classList.toggle("blur");
  document.querySelector(".empty").classList.toggle("blur");
  document.querySelector(".board-project-title").classList.toggle("blur");
  document.querySelector(".board").classList.toggle("blur");
  document.querySelector(".invited-menu-popup").classList.toggle("hidden");
  if (
    document.querySelector(".invited-menu-popup").classList.contains("hidden")
  ) {
    document
      .querySelector(".invite-menu-toggle")
      .addEventListener("click", toggleInviteMenu);

    document.querySelector(".invitation-form").classList.add("hidden");
    document.querySelector(".invited-add").classList.remove("hidden");
  } else {
    document
      .querySelector(".invite-menu-toggle")
      .removeEventListener("click", toggleInviteMenu);
  }
}

// Mostrar o esconder el input para añadir invitado
function toggleNewInvite(e) {
  e.target.closest("dialog").querySelector("form").classList.toggle("hidden");
  e.target.closest("dialog").querySelector("input").value = "";
  e.target
    .closest("dialog")
    .querySelector(".invited-add")
    .classList.toggle("hidden");
}

// POST a un php que añade el nombre del invitado a un array de invitados del proyecto
async function sendInvite() {
  const urlParams = new URLSearchParams(document.location.search);
  const invitedName = document.querySelector(".invite-input").value;
  try {
    const response = await fetch("/lib/invite.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        owner: urlParams.get("owner"),
        projectName: urlParams.get("pname"),
        invited: invitedName,
      }),
    });
    if (!response.ok) {
      throw new Error("Nope");
    } else {
      console.log(await response.text());
      window.location.href = window.location.href;
    }
  } catch (err) {
    console.error(err);
  }
}

// POST a un php que retira un invitado del array de invitados
async function removeInvite(e) {
  const urlParams = new URLSearchParams(document.location.search);
  const invitedName = e.target.closest("li").querySelector("p").textContent;
  try {
    const response = await fetch("/lib/removeInvite.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        owner: urlParams.get("owner"),
        projectName: urlParams.get("pname"),
        invited: invitedName,
      }),
    });
    if (!response.ok) {
      throw new Error("Nope");
    } else {
      console.log(await response.text());
      window.location.href = window.location.href;
    }
  } catch (err) {
    console.error(err);
  }
}

// Gestión de los eventos relacionados con crear una tarjeta o cancelar la creación
if (document.querySelector(".newcard-start") !== null) {
  document
    .querySelector(".newcard-start")
    .addEventListener("click", toggleAddMenu);
}
document.querySelector(".newcard-confirm").addEventListener("click", addCard);
document
  .querySelector(".newcard-cancel")
  .addEventListener("click", toggleAddMenu);

// Evento para crear una tarea dentro de una tarjeta
document.querySelector(".newcard-add-task").addEventListener("click", addTask);

// Cambia entre enseñar el popup de crear tarjeta con blur de fondo o esconder el popup
// No borra los datos introducidos al cancelar pero sí limpia los inputs al introducir
// Este comportamiento se controla en la función addCard();
function toggleAddMenu() {
  document.querySelector("header").classList.toggle("blur");
  document.querySelector(".empty").classList.toggle("blur");
  document.querySelector(".board-project-title").classList.toggle("blur");
  document.querySelector(".board").classList.toggle("blur");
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
  // Color aleatorio
  const randomNum = Math.floor(Math.random() * 5);
  const colorList = ["red", "orange", "yellow", "green", "blue"];
  const randomColor = colorList[randomNum];

  // Elemento article contenedor raíz
  const card = document.createElement("article");
  card.classList.add("card", `card-${randomColor}`);

  let randomRotation = Math.random() / 200;
  const randomDirection = Math.random();
  if (randomDirection < 0.5) {
    randomRotation = 1 - randomRotation;
  }
  card.style.transform = `rotate(${randomRotation}turn)`;

  // Título y descripción opcional
  const title = document.createElement("h3");
  title.textContent = `${newtitle.trim()}`;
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
        input.addEventListener("change", function () {
          document.dispatchEvent(update);
        });
        label.appendChild(input);

        listItem.appendChild(label);
        taskList.appendChild(listItem);
      }
    }

    // Última comprobación para no añadir una lista de tareas vacía
    if (taskList.querySelector("li") !== null) {
      const separator = document.createElement("hr");
      separator.classList.add(`card-${randomColor}-fold`);
      card.appendChild(separator);
      card.appendChild(taskList);
    }
  }

  // Botón para borrar la tarjeta
  const button = document.createElement("button");
  button.textContent = "Borrar";
  button.addEventListener("click", deleteCard);
  card.appendChild(button);

  // Detalle del pliegue
  const fold = document.createElement("div");
  fold.classList.add("card-fold", `card-${randomColor}-fold`);
  card.appendChild(fold);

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
  document.dispatchEvent(update);
}

// Borra una tarjeta
function deleteCard(e) {
  e.target.closest(".card").remove();
  document.dispatchEvent(update);
}

// Clase de tarjeta de javascript para guardar sus datos
class Card {
  constructor(section, title, description, tasklist) {
    this.section = section;
    this.title = title;
    this.description = description;
    this.tasklist = tasklist;
  }
}

function getSectionName(section) {
  if (section.classList.contains("idea-section")) {
    return "idea";
  }
  if (section.classList.contains("todo-section")) {
    return "todo";
  }
  if (section.classList.contains("doing-section")) {
    return "doing";
  }
  if (section.classList.contains("done-section")) {
    return "done";
  }
}

// Devuelve un array con los datos de las tarjetas necesarios para guardarlas
function getCurrentCards() {
  const cardElements = document.querySelectorAll(".card");
  const cardList = [];
  for (let card of cardElements) {
    const section = getSectionName(card.closest("section"));

    const title = card.querySelector("h3").textContent;

    let desc = card.querySelector("p");
    if (desc === null) {
      desc = "";
    } else {
      desc = desc.textContent;
    }

    let tasklist = [];
    const tasklistElement = card.querySelector("ul");
    if (tasklistElement !== null) {
      const listItems = tasklistElement.querySelectorAll("label");
      for (const item of listItems) {
        const task = {
          task: item.textContent,
          check: item.querySelector("input").checked,
        };
        tasklist.push(task);
      }
    }

    cardList.push(new Card(section, title, desc, tasklist));
  }

  return cardList;
}

// Petición para cerrar sesión
document.querySelector(".logout").addEventListener("click", function () {
  window.location.href = "/lib/logout.php";
  // try {
  //   const response = await fetch("../lib/logout.php");
  //   if (!response.ok) {
  //     throw new Error("Nope");
  //   } else {

  //   }
  // } catch (err) {
  //   console.error(err);
  // }
});
