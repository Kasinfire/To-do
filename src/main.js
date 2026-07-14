import axios from "axios";

const button = document.getElementById("addTaskBttn");
const deleteBtn = document.getElementById("taskList");
let activeTab = "pending";

const pendingTab = document.getElementById("pendingTab");
const doneTab = document.getElementById("doneTab");

const ACTIVE_TAB_CLASSES = ["text-[#00E5B0]", "border-b-2", "border-[#00E5B0]"];
const INACTIVE_TAB_CLASSES = ["text-zinc-500"];


pendingTab.addEventListener("click", function () {
  activeTab = "pending";

  pendingTab.classList.add(...ACTIVE_TAB_CLASSES);
  pendingTab.classList.remove(...INACTIVE_TAB_CLASSES);

  doneTab.classList.add(...INACTIVE_TAB_CLASSES);
  doneTab.classList.remove(...ACTIVE_TAB_CLASSES);

  axios.get("http://localhost:3000/tareas").then(function (answer) {
    showTask(answer.data);
  });
});

doneTab.addEventListener("click", function () {
  activeTab = "done";

  doneTab.classList.add(...ACTIVE_TAB_CLASSES);
  doneTab.classList.remove(...INACTIVE_TAB_CLASSES);

  pendingTab.classList.add(...INACTIVE_TAB_CLASSES);
  pendingTab.classList.remove(...ACTIVE_TAB_CLASSES);

  axios.get("http://localhost:3000/tareas").then(function (answer) {
    showTask(answer.data);
  });
});

axios
  .get("http://localhost:3000/tareas")
  .then(function (answer) {
    showTask(answer.data);
  })
  .catch(function (error) {
    console.error("Error al obtener tareas:", error);
  });

function showTask(tasks) {
  const conteiner = document.getElementById("taskList");
  conteiner.innerHTML = "";
  const pendingTask = tasks.filter(function (task1) {
    return Number(task1.terminado) !== 1;
  });

  const doneTask = tasks.filter(function (task1) {
    return Number(task1.terminado) === 1;
  });

  let listToDO = [];
  if (activeTab == "pending") {
    listToDO = pendingTask;
  } else {
    listToDO = doneTask;
  }

  const CARD_STYLES = [
    { card: "#FC46A2", tape: "#00E5B0", rotate: "-6deg" },
    { card: "#FFCC00", tape: "#A100A1", rotate: "4deg" },
    { card: "#67D4B6", tape: "#FF3D8A", rotate: "-4deg" },
  ];

  listToDO.forEach(function (task, index) {
    const style = CARD_STYLES[index % CARD_STYLES.length];

    const html = `
      <div class="relative w-full break-inside-avoid mb-6">
        <span class="absolute -top-3 left-6 w-24 h-8 rotate-[${style.rotate}] shadow-[0_2px_3px_rgba(0,0,0,0.4)] z-10" style="background-color: ${style.tape}"></span>

        <div class="flex flex-col justify-between h-fit min-h-[120px] px-5 pt-10 pb-6 shadow-[0_4px_8px_rgba(0,0,0,0.35)] text-black font-['Patrick_Hand']" style="background-color: ${style.card}">

          <div class="flex items-start gap-3">
             <div class="relative flex items-center justify-center shrink-0 mt-1">
               <input type="checkbox" class="peer appearance-none w-6 h-6 border-2 border-black bg-white cursor-pointer checked:bg-black transition-all" data-id="${task.id}" ${task.terminado ? "checked" : ""}>
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="absolute w-4 h-4 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity">
                 <polyline points="20 6 9 17 4 12"></polyline>
               </svg>
             </div>

             <div id="texto-${task.id}" class="text-xl leading-tight break-all w-full ${task.terminado ? "line-through opacity-60" : ""}">
               ${task.tarea}
             </div>
          </div>
          
          <div class="flex justify-end gap-4 text-black mt-6">
            <button class="btn-editar hover:opacity-60 transition-opacity" data-id="${task.id}">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
              </svg>
            </button>

            <button class="btn-eliminar hover:opacity-60 transition-opacity" data-id="${task.id}">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="pointer-events-none">
                <path d="M3 6h18"/>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
              </svg>
            </button>
          </div>

        </div>
      </div>
    `;

    conteiner.innerHTML += html;
  });
}

button.addEventListener("click", function () {
  const input = document.getElementById("newTaskInput");
  console.log(input.value);

  if (input.value.trim() === "") {
    alert("No se puede enviar sin una tarea");
    return;
  }

  axios
    .post("http://localhost:3000/tareas", {
      tarea: input.value,
      terminado: false,
    })
    .then(function (answer) {
      axios
        .get("http://localhost:3000/tareas")
        .then(function (answerGet) {
          showTask(answerGet.data);
          input.value = "";
        })
        .catch(function (error) {
          console.error("Error al obtener tareas:", error);
        });
    })
    .catch(function (error) {
      console.error("Error al crear tarea:", error);
    });
});

deleteBtn.addEventListener("click", function (dlt) {
  if (dlt.target.classList.contains("btn-eliminar")) {
    const id = dlt.target.dataset.id;
    axios
      .delete("http://localhost:3000/tareas/" + id)
      .then(function (respuesta) {
        console.log("Tarea eliminada");
        axios
          .get("http://localhost:3000/tareas")
          .then(function (answerGet) {
            showTask(answerGet.data);
          })
          .catch(function (error) {
            console.error("Error al obtener tareas:", error);
          });
      })
      .catch(function (error) {
        console.error("Error al eliminar:", error);
      });
  }

  if (dlt.target.classList.contains("btn-editar")) {
    const id = dlt.target.dataset.id;
    const divTexto = document.getElementById("texto-" + id);

    divTexto.contentEditable = "true";
    divTexto.focus();
    divTexto.classList.add("border-b-2", "border-black", "outline-none");

    divTexto.addEventListener("keydown", function (evento) {
      if (evento.key === "Enter") {
        evento.preventDefault(); 
        divTexto.blur(); 
      }
    });

    divTexto.addEventListener(
      "blur",
      function () {
        divTexto.contentEditable = "false";
        divTexto.classList.remove("border-b-2", "border-black", "outline-none");

        const nuevoTexto = divTexto.textContent.trim();

        if (nuevoTexto !== "") {
          axios
            .patch("http://localhost:3000/tareas/" + id, { tarea: nuevoTexto })
            .then(function (answer) {
              console.log("¡Tarea editada y guardada!");
            })
            .catch(function (error) {
              console.error("Error al guardar la edición", error);
            });
        }
      },
      { once: true },
    );
  }
});

deleteBtn.addEventListener("change", function (clk) {
  if (clk.target.tagName === "INPUT") {
    const id = clk.target.dataset.id;
    const mode = clk.target.checked;

    axios
      .put("http://localhost:3000/tareas/" + id, { terminado: mode })
      .then(function (answer) {
        console.log("Actualizado");
        axios
          .get("http://localhost:3000/tareas")
          .then(function (answerGet) {
            showTask(answerGet.data);
          })
          .catch(function (error) {
            console.error("Error al obtener tareas:", error);
          });
      })
      .catch(function (error) {
        console.error("Error al actualizar:", error);
      });
  }
});
