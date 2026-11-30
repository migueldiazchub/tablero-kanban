let counter = 1;

// PENDING: params (title, description, tasklist)
function createCard() {
  const card = document.createElement("article");
  card.classList.add("card");

  const title = document.createElement("h2");
  title.textContent = `Carta ${counter++}`;
  card.appendChild(title);

  const desc = document.createElement("p");
  desc.textContent = "Mondongo mondongo mondongo";
  card.appendChild(desc);

  const label1 = document.createElement("label");
  label1.textContent = "Es verdad";
  const input1 = document.createElement("input");
  input1.setAttribute("name", "mond");
  input1.setAttribute("type", "radio");
  label1.appendChild(input1);
  card.appendChild(label1);

  const label2 = document.createElement("label");
  label2.textContent = "No";
  const input2 = document.createElement("input");
  input2.setAttribute("name", "mond");
  input2.setAttribute("type", "radio");
  label2.appendChild(input2);
  card.appendChild(label2);

  const button = document.createElement("button");
  button.textContent = "Borrar";
  button.addEventListener("click", deleteCard);
  card.appendChild(button);

  // card.addEventListener("pointerdown", dragStart);
  // card.addEventListener("pointerup", dragStop);
  document.querySelector(".idea-section").children[1].appendChild(card);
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
