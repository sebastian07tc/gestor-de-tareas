const input = document.querySelector("input");
const sectionInput = document.querySelector('.section-input');
const sectionFilterDiv = document.querySelector('.section-filter');
const filterTodas = document.getElementById("filter-todas");
const filterPendientes = document.getElementById("filter-pendientes");
const filterProceso = document.getElementById("filter-proceso");
const filterCompletadas = document.getElementById("filter-completadas");
const countPendientes = document.getElementById("count-pendientes");
const countProceso = document.getElementById("count-proceso");
const countCompletadas = document.getElementById("count-completadas");
const addBtn = document.querySelector(".btn-add");
const ul = document.querySelector("ul");
const empty = document.querySelector(".empty");
const dateInput = document.querySelector(".date-input");
const timeInput = document.querySelector(".time-input");

addBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const text = input.value;
  const section = sectionInput.value.trim();
  const fecha = dateInput.value;
  const hora = timeInput.value;

  if (text !== "" && fecha !== "" && hora !== "" && section !== "") {
    const li = document.createElement("li");
    li.setAttribute("data-status", "pendiente");
    li.setAttribute("data-section", section);
    const p = document.createElement("p");
    p.textContent = text;

    // Mostrar sección
    const sectionSpan = document.createElement("span");
    sectionSpan.textContent = ` | Sección: ${section}`;
    sectionSpan.style.fontWeight = "bold";
    sectionSpan.style.color = "#0984e3";

    // Mostrar fecha y hora de planificación
    const planSpan = document.createElement("span");
    planSpan.textContent = ` | Planificado para: ${fecha} ${hora}`;
    planSpan.style.fontSize = "0.9em";
    planSpan.style.color = "gray";

    li.appendChild(p);
    li.appendChild(sectionSpan);
    li.appendChild(planSpan);
    li.appendChild(addInProgressBtn(li));
    li.appendChild(addCompleteBtn(li));
    li.appendChild(addDeleteBtn());
    ul.appendChild(li);
    li.classList.add("fade-in");
    setTimeout(() => li.classList.remove("fade-in"), 600);
    updateCounters();
    updateSectionFilters();
function addInProgressBtn(li) {
  const inProgressBtn = document.createElement("button");
  inProgressBtn.textContent = "En proceso";
  inProgressBtn.className = "btn-inprogress";

  inProgressBtn.addEventListener("click", (e) => {
    li.setAttribute("data-status", "proceso");
    li.style.backgroundColor = "#fff3cd";
    li.style.textDecoration = "none";
    li.style.opacity = "1";
    inProgressBtn.disabled = true;
    inProgressBtn.textContent = "En proceso";
    updateCounters();
  });
  return inProgressBtn;
}

  input.value = "";
  sectionInput.value = "";
  dateInput.value = "";
  timeInput.value = "";
  empty.style.display = "none";
function updateSectionFilters() {
  // Obtener todas las secciones únicas
  const all = ul.querySelectorAll("li");
  const secciones = new Set();
  all.forEach(li => {
    const sec = li.getAttribute("data-section");
    if (sec) secciones.add(sec);
  });
  // Limpiar y crear botones
  sectionFilterDiv.innerHTML = '';
  const btnTodas = document.createElement('button');
  btnTodas.textContent = 'Todas las secciones';
  btnTodas.className = 'filter-btn';
  btnTodas.onclick = () => {
    all.forEach(li => li.style.display = 'flex');
  };
  sectionFilterDiv.appendChild(btnTodas);
  secciones.forEach(sec => {
    const btn = document.createElement('button');
    btn.textContent = sec;
    btn.className = 'filter-btn';
    btn.onclick = () => {
      all.forEach(li => {
        if (li.getAttribute('data-section') === sec) {
          li.style.display = 'flex';
        } else {
          li.style.display = 'none';
        }
      });
    };
    sectionFilterDiv.appendChild(btn);
  });
}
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

function addCompleteBtn(li) {
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Completar";
  completeBtn.className = "btn-complete";

  completeBtn.addEventListener("click", (e) => {
    li.setAttribute("data-status", "completada");
    li.style.textDecoration = "line-through";
    li.style.opacity = "0.6";
    completeBtn.disabled = true;
    completeBtn.textContent = "Completada";
    updateCounters();
  });
  return completeBtn;
}
function updateCounters() {
  const all = ul.querySelectorAll("li");
  let pendientes = 0, proceso = 0, completadas = 0;
  all.forEach(li => {
    const status = li.getAttribute("data-status");
    if (status === "pendiente") pendientes++;
    else if (status === "proceso") proceso++;
    else if (status === "completada") completadas++;
  });
  if (countPendientes) countPendientes.textContent = `Pendientes: ${pendientes}`;
  if (countProceso) countProceso.textContent = `En proceso: ${proceso}`;
  if (countCompletadas) countCompletadas.textContent = `Completadas: ${completadas}`;
}

function filterTasks(status) {
  const all = ul.querySelectorAll("li");
  all.forEach(li => {
    if (status === "todas" || li.getAttribute("data-status") === status) {
      li.style.display = "flex";
    } else {
      li.style.display = "none";
    }
  });
}

if (filterTodas) filterTodas.onclick = () => {
  filterTasks("todas");
  setActiveFilter(filterTodas);
};
if (filterPendientes) filterPendientes.onclick = () => {
  filterTasks("pendiente");
  setActiveFilter(filterPendientes);
};
if (filterProceso) filterProceso.onclick = () => {
  filterTasks("proceso");
  setActiveFilter(filterProceso);
};
if (filterCompletadas) filterCompletadas.onclick = () => {
  filterTasks("completada");
  setActiveFilter(filterCompletadas);
};

function setActiveFilter(btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

