
// sessionStorage
// localStorage

// setItem(key, value) – сохранить пару ключ/значение.
// getItem(key) – получить данные по ключу key.
// removeItem(key) – удалить данные с ключом key.
// clear() – удалить всё.
// key(index) – получить ключ на заданной позиции.
// length – количество элементов в хранилище.

// interface Task {
//     id: number;
//     name: string;
//     isDone: boolean;
// }
//
// const tasks: Task[] = [
//     {
//         id: 1,
//         name: 'space',
//         isDone: false,
//     },
//     {
//         id: 2,
//         name: 'it',
//         isDone: false,
//     }
// ]
// localStorage.setItem("tasks", JSON.stringify(tasks))
// const savedTasks = localStorage.getItem("tasks");
// if(savedTasks) {
//     const parsedTasks: Task[] = JSON.parse(savedTasks);
//     console.log(parsedTasks);
// }

// Интерфейс для описания задачи
interface Task {
    id: number;
    title: string;
    isDone: boolean;
}

// DOM-элементы
const input = document.querySelector<HTMLInputElement>("#input")!;
const btn = document.querySelector<HTMLButtonElement>("#btn")!;
const list = document.querySelector<HTMLUListElement>("#list")!;

// Функция отображения задач
function view(): void {
    const tasks: Task[] = JSON.parse(localStorage.getItem("task") || "[]");
    let allList = "";

    tasks.forEach((el) => {
        allList += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <span class="${el.isDone ? "line" : ""}">
          <input type="checkbox" class="checkbox mx-1" ${el.isDone ? "checked" : ""}>
          ${el.title}
        </span>
        <button class="del-btn btn btn-danger">delete</button>
      </li>
    `;
    });

    list.innerHTML = allList;
    deleteTask();
    changeStatus();
}
view();

// Добавление новой задачи
btn.addEventListener("click", () => {
    const tasks: Task[] = JSON.parse(localStorage.getItem("task") || "[]");

    const newTask: Task = {
        id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
        title: input.value.trim(),
        isDone: false,
    };

    if (newTask.title) {
        tasks.push(newTask);
        localStorage.setItem("task", JSON.stringify(tasks));
        input.value = "";
        view();
    }
});

// Удаление задачи
function deleteTask(): void {
    const buttons = document.querySelectorAll<HTMLButtonElement>(".del-btn");
    let tasks: Task[] = JSON.parse(localStorage.getItem("task") || "[]");

    buttons.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            tasks = tasks.filter((_, idx) => idx !== index);
            localStorage.setItem("task", JSON.stringify(tasks));
            view();
        });
    });
}

// Изменение статуса (isDone)
function changeStatus(): void {
    const checkBoxes = document.querySelectorAll<HTMLInputElement>(".checkbox");
    let tasks: Task[] = JSON.parse(localStorage.getItem("task") || "[]");

    checkBoxes.forEach((check, index) => {
        check.addEventListener("click", () => {
            tasks = tasks.map((el, idx) => {
                if (index === idx) {
                    return { ...el, isDone: !el.isDone };
                }
                return el;
            });
            localStorage.setItem("task", JSON.stringify(tasks));
            view();
        });
    });
}

// function addNew() {
//     if (input.value !== "") {
//         const newList = `<li class="list-group-item d-flex justify-content-between align-items-center">
//         <span>
//         <input type="checkbox" class="checkbox mx-1">
//         ${input.value}
//     </span>
//     <button class="del-btn btn btn-danger">delete</button>
//     </li>`
//         list.innerHTML += newList
//         input.value = ""
//     }
// }
//
// input.addEventListener("keydown", (e: KeyboardEvent) => {
//     if (e.key === "Enter") {
//         addNew()
//     }
// })
//
// btn.addEventListener("click", (e: MouseEvent) => {
//     addNew()
// })
//
// list.addEventListener("click", (e) => {
//     const target = e.target as HTMLElement;
//     if(target.classList.contains("del-btn")) {
//         const li = target.closest("li");
//         if(li) li.remove();
//     }
//     if(target.classList.contains("checkbox")) {
//         const span = target.closest("span");
//         if(span) span.classList.toggle("line");
//     }
// })