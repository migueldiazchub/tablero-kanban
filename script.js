const cards = document.querySelectorAll(".card");
for (let card of cards) {
  card.addEventListener("mousedown", cardPress);
  card.addEventListener("mouseup");
}

function cardPress(e) {
  e.target.addEventListener("mouseout", cardMove);
}

function cardMove(e) {}

function cardRelease(e) {}

// PENDING: params (title, description, tasklist)
function createCard() {
  const card = document.createElement("article");

  const title = document.createElement("h2");
  title.textContent = "Título";
  card.appendChild(title);

  const desc = document.createElement("p");
  desc.textContent = "Mondongo mondongo mondongo";
  card.appendChild(desc);

  const label1 = document.createElement("label");
  label1.textContent = "Es verdad";
  const input1 = document.createElement("input");
  card.appendChild(label1);
}
<article class="card">
  <h2>Título</h2>
  <p>Mondongo mondongo mondongo</p>
  <label>
    Es verdad
    <input name="mond" type="radio" />
  </label>
  <label>
    No
    <input name="mond" type="radio" />
  </label>
  <button>Borrar</button>
</article>;
