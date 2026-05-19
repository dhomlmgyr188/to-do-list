export function initScriptToDoList() {
    const taskBtn = document.querySelector(".task-btn");
    const taskInput = document.getElementById("writigTask");
    const tasksContainer = document.querySelector(".tasks-container");

    taskInput.focus();

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    taskInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            taskBtn.click();
        }
    });

    taskBtn.addEventListener("click", () => {
        const task = taskInput.value.trim();
        if (!task) return;

        tasksContainer.style.display = "flex";
        taskInput.focus();

        tasks.push(
            {
                text: task,
                completed: false
            }
        );

        saveTasks()
        renderTasks();

        taskInput.value = "";
    })

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function renderTasks() {
        tasksContainer.innerHTML = "";

        if (tasks.length === 0) {
            tasksContainer.innerHTML =
                "<p class='no-task'>لا توجد مهام</p>";
            return;
        }

        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.classList.add("task");

            const span = document.createElement("span");
            span.textContent = task.text;

            if (task.completed) {
                li.classList.add("done");
            }

            const actions = document.createElement("div");
            actions.classList.add("task-actions");

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = '✖';
            deleteBtn.classList.add("deleteBtn");


            deleteBtn.addEventListener("click", () => {
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
                taskInput.focus();
            })

            const completeBtn = document.createElement("button");
            completeBtn.textContent = "✔"
            completeBtn.classList.add("completeBtn");
            if (task.completed) {
                completeBtn.disabled = true;
            }
            completeBtn.addEventListener("click", () => {
                task.completed = true;
                saveTasks();
                renderTasks();
                taskInput.focus();
            });

            const editBtn = document.createElement("button");
            editBtn.textContent = "✎"
            editBtn.classList.add("editBtn");
            if (task.completed) {
                editBtn.disabled = true;
            }

            editBtn.addEventListener("click", () => {
                const newTask = prompt("عدل المهمة", task.text);
                if (!newTask || !newTask.trim()) return;
                task.text = newTask.trim();
                saveTasks();
                renderTasks();
                taskInput.focus();
            })

            actions.appendChild(completeBtn);
            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);

            li.appendChild(actions);
            li.appendChild(span);
            tasksContainer.appendChild(li);
        })
    }
    renderTasks();
}