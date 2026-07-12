import axios from "axios";

const button = document.getElementById("addTaskBttn");
const deleteBtn = document.getElementById("taskList");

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

  tasks.forEach(function (task) {
    console.log(task);
    const html = `<input type="checkbox" data-id="${task.id}" ${task.terminado ? "checked" : ""}> <div>${task.tarea} <button data-id="${task.id}">Eliminar</button></div> <button data-id="${task.id}">Editar</button></div>`;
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
    .post("http://localhost:3000/tareas", { tarea: input.value })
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
  if (dlt.target.textContent === "Eliminar") {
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
  if (dlt.target.textContent === "Editar") {
    const id = dlt.target.dataset.id;
    const newTxt = prompt("Edita tu tarea:");
    if (newTxt === null || newTxt.trim() === "") {
      return; 
    }
    axios
      .put("http://localhost:3000/tareas/" + id, { tarea: newTxt })
      .then(function (answer) {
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
      console.error("Error al editar:", error);
      });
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
