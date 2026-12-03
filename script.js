let counter = 1;

// Gestión de los eventos relacionados con crear una tarjeta o cancelar la creación
document
  .querySelector(".newcard-start")
  .addEventListener("click", toggleAddMenu);
document.querySelector(".newcard-confirm").addEventListener("click", addCard);
document
  .querySelector(".newcard-cancel")
  .addEventListener("click", toggleAddMenu);

// Cambia entre enseñar el popup de crear tarjeta con blur de fondo o esconder el popup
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

document.querySelector(".newcard-add-task").addEventListener("click", addTask);

function addTask(e) {
  const task = document.createElement("li");
  const taskNumber = e.target.closest("ul").querySelectorAll("li").length + 1;

  const input = document.createElement("input");
  input.classList.add("newcard-input");
  input.value = `Tarea ${taskNumber}`;
  task.appendChild(input);

  const deleteButton = document.createElement("button");
  deleteButton.classList.add("newcard-delete-task");
  deleteButton.setAttribute("type", "button");
  deleteButton.textContent = "Borrar";
  deleteButton.addEventListener("click", deleteTask);
  task.appendChild(deleteButton);

  e.target.closest("ul").insertBefore(task, e.target);

  // <li>
  //   <input
  //     class="newcard-input"
  //     type="text"
  //     maxlength="80"
  //     placeholder="Nueva tarea"
  //   /><button class="newcard-delete-task" type="button">Borrar</button>
  // </li>
}

function deleteTask(e) {
  e.target.closest("li").remove();
}

// Recibe los datos de una nueva tarea y devuelve un elemento html compuesto
// PENDING: params (title, description, tasklist)
function createCardElement(newtitle, newdesc) {
  const card = document.createElement("article");
  card.classList.add("card");

  const title = document.createElement("h2");
  title.textContent = `${newtitle} ${counter++}`;
  card.appendChild(title);

  const desc = document.createElement("p");
  desc.textContent = newdesc;
  card.appendChild(desc);

  // base tarea
  // const label = document.createElement("label");
  // label.textContent = "Es verdad";
  // const input = document.createElement("input");
  // input.setAttribute("name", "mond");
  // input.setAttribute("type", "checkbox");
  // label.appendChild(input);
  // card.appendChild(label);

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
// PENDING: restrict on empty values
function addCard() {
  const form = document.querySelector(".card-creation-form");
  const formData = new FormData(form);
  const card = createCardElement(
    formData.get("newtitle"),
    formData.get("newdesc"),
  );
  form.querySelector("input").value = "";
  form.querySelector("textarea").value = "";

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
