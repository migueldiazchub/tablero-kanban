let counter = 1;

document.querySelector(".newcard-confirm").addEventListener("click", addCard);

function addCard() {
  const form = document.querySelector(".card-creation-form");
  const formData = new FormData(form);
  const card = createCardElement(formData["newtitle"], formData["newdesc"]);
  document.querySelector(".idea-section").children[1].appendChild(card);
}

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
