const input = document.querySelector("input");
const addBtn = document.querySelector(".btn-add");
const ul = document.querySelector("ul");
const empty = document.querySelector(".empty");
const dateInput = document.querySelector(".date-input");
const timeInput = document.querySelector(".time-input");

addBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const text = input.value;
  const fecha = dateInput.value;
  const hora = timeInput.value;

  if (text !== "" && fecha !== "" && hora !== "") {
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.textContent = text;

    // Mostrar fecha y hora de planificación
    const planSpan = document.createElement("span");
    planSpan.textContent = ` | Planificado para: ${fecha} ${hora}`;
    planSpan.style.fontSize = "0.9em";
    planSpan.style.color = "gray";

  li.appendChild(p);
  li.appendChild(planSpan);
  li.appendChild(addCompleteBtn());
  li.appendChild(addDeleteBtn());
  ul.appendChild(li);

    input.value = "";
    dateInput.value = "";
    timeInput.value = "";
    empty.style.display = "none";
  }
});

function addDeleteBtn() {
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.className = "btn-delete";

  deleteBtn.addEventListener("click", (e) => {
    const item = e.target.parentElement;
    ul.removeChild(item);

    const items = document.querySelectorAll("li");
    if (items.length === 0) {
      empty.style.display = "block";
    }
  });
  return deleteBtn;
}

function addCompleteBtn() {
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Completar";
  completeBtn.className = "btn-complete";

  completeBtn.addEventListener("click", (e) => {
    const item = e.target.parentElement;
    item.style.textDecoration = "line-through";
    item.style.opacity = "0.6";
    completeBtn.disabled = true;
    completeBtn.textContent = "Completada";
  });
  return completeBtn;
}