let search = document.querySelector("#search")
let gridShape = document.querySelector("#gridShape")
let listShape = document.querySelector("#listShape")
let darkModeShape = document.querySelector("#darkModeShape")
let addNewTask = document.querySelector("#addNewTask")
let toDo = document.querySelector("#toDo")
let nextUpCount = document.querySelector("#nextUpCount")
let inProgress = document.querySelector("#inProgress")
let inProgressCount = document.querySelector("#inProgressCount")
let done = document.querySelector("#done")
let doneCount = document.querySelector("#doneCount")
let statusInput = document.querySelector("#status")
let categoryInput = document.querySelector("#category")
let titleInput = document.querySelector("#title")
let descriptionInput = document.querySelector("#description")
let addBtnTask = document.querySelector("#addBtnTask")
let updateBtnTask = document.querySelector("#updateBtnTask")
let formSection = document.querySelector("#formSection")
let model = document.querySelector("#model")
let tasks = document.querySelector("#tasks")


let arrTask = []
let updateIndex;

// Other Local Storage
// let arrTask = JSON.parse(localStorage.getItem("tasks")) || [];
// for (let i = 0; i < arrTask.length; i++) {
//     displayTask(i)
// } 

let containers = {
    nextUp: document.querySelector("#nextUpSection"),
    inProgress: document.querySelector("#inProgressSection"),
    done: document.querySelector("#doneSection"),
}

// Local Storage
if (localStorage.getItem("tasks") != null) {
    arrTask = JSON.parse(localStorage.getItem("tasks"))
    for (let i = 0; i < arrTask.length; i++) {
        displayTask(i)
    }
} else {
    arrTask = []
}



function showFormSection() {
    formSection.classList.remove("d-none")
}

function hideFormSection() {
    formSection.classList.add("d-none")
    clearForm()
    addBtnTask.classList.remove("d-none")
    updateBtnTask.classList.add("d-none")
}

function addTask() {
    let task = {
        status: statusInput.value,
        category: categoryInput.value,
        title: titleInput.value,
        description: descriptionInput.value,
    }

    arrTask.push(task)
    displayTask(arrTask.length - 1)

    localStorage.setItem("tasks", JSON.stringify(arrTask))

    console.log(arrTask);
}

function displayTask(index) {
    let htmlTask = `
    <div class="task">
    <h3 class="text-capitalize fw-bolder">${arrTask[index].title}</h3>
    <p class="description text-capitalize">${arrTask[index].description}</p>
        <h4 class="caregory text-capitalize">${arrTask[index].category}</h4>
        <ul class="task-options list-unstyled d-flex gap-3 fs-5 m-0">
          <li><i class="bi bi-pencil-square" onclick="infoTask(${index})" ></i></li>
          <li><i class="bi bi-trash-fill" onclick="deleteTask(${index})" ></i></li>
          <li><i class="bi bi-palette-fill" onclick="changeColor(event)" ></i></li>
          </ul>
          </div>
          `
    containers[arrTask[index].status].querySelector(".tasks").innerHTML += htmlTask;
}

function clearForm() {
    // statusInput.value = ""
    // categoryInput.value = ""
    titleInput.value = ""
    descriptionInput.value = ""
}

function generateColor() {
    let colorChar = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f"]
    let color = "#"
    for (let i = 0; i < 6; i++) {
        let random = Math.trunc(Math.random() * colorChar.length)
        color += colorChar[random]
    }
    return color + "22";
}

function changeColor(e) {
    let bgColor = generateColor()
    console.log(bgColor);
    e.target.closest(".task").style.backgroundColor = bgColor

}

function deleteTask(index) {
    emptyContainers()
    arrTask.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(arrTask));
    for (let i = 0; i < arrTask.length; i++) {
        displayTask(i)
    }
}

function infoTask(index) {
    showFormSection()
    statusInput.value = arrTask[index].status
    categoryInput.value = arrTask[index].category
    titleInput.value = arrTask[index].title
    descriptionInput.value = arrTask[index].description
    addBtnTask.classList.add("d-none")
    updateBtnTask.classList.remove("d-none")
    updateIndex = index
}

function updateTask() {
    arrTask[updateIndex].status = statusInput.value;
    arrTask[updateIndex].category = categoryInput.value;
    arrTask[updateIndex].title = titleInput.value;
    arrTask[updateIndex].description = descriptionInput.value;

    emptyContainers()

    localStorage.setItem("tasks", JSON.stringify(arrTask));
    for (let i = 0; i < arrTask.length; i++) {
        displayTask(i)
    }

    hideFormSection()
    addBtnTask.classList.remove("d-none")
    updateBtnTask.classList.add("d-none")
    clearForm()

}


function emptyContainers() {
    for (item in containers) {
        containers[item].querySelector(".tasks").innerHTML = ""
    }
}






addNewTask.addEventListener("click", showFormSection)

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        hideFormSection()
    }
})

model.addEventListener("click", (e) => {
    if (e.target.id == "model") {
        hideFormSection()
    }
})

addBtnTask.addEventListener("click", () => {
    addTask()
    hideFormSection()
    clearForm()
})

updateBtnTask.addEventListener("click", updateTask)