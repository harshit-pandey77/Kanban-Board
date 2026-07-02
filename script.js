let tasksData = {}

const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
const Columns = [ todo,progress, done ];
let dragElement = null;
function addTask(title,desc,Column){
    const div = document.createElement("div")
    div.classList.add("task")
    div.setAttribute("draggable", "true")

    div.innerHTML = `
    <h2>${title}</h2>
    <p>${desc}</p>
    <button>Delete</button>
    `
    Column.appendChild(div);

    div.addEventListener("drag", (e) => {
        dragElement = div;
    })
    return(div);
}


if (localStorage.getItem("tasks")){ 
    const data = JSON.parse(localStorage.getItem("tasks"));
    console.log(data)

    for(const col in data ){
        const Column = document.querySelector(`#${col}`);
        data[col].forEach(task => {
            const div = document.createElement("div")
            div.classList.add("task")
            div.setAttribute("draggable", "true")

            div.innerHTML =`
            <h2>${task.title}</h2>
            <p>${task.desc}</p>
            <button>Delete</button>
            `
            Column.appendChild(div)
            
            div.addEventListener("drag", (e) => {
                dragElement = div;
            })


        })
        const tasks = Column.querySelectorAll(".task");
        const count = Column.querySelector(".right");
        count.innerText = tasks.length

    }
}

const tasks = document.querySelectorAll('.task');

tasks.forEach(task => {
    task.addEventListener("drag", (e) => {
        //  console.log("dragging",e);
         dragElement = task;
    })
})

function addDragEventsOneColumn(Column) {
    Column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        Column.classList.add("hover-over");
    })
    Column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        Column.classList.remove("hover-over");
    })

    Column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

    Column.addEventListener("drop", (e =>{
        e.preventDefault();

        
        Column.appendChild(dragElement);
        Column.classList.remove("hover-over");

        

        Columns.forEach(col => {
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");
            
            tasksData[ col.id ] = Array.from(tasks).map(t => {
                return{
                    title: t.querySelector("h2").innerText,
                    desc: t.querySelector("p").innerText
                }
            })
            localStorage.setItem("tasks", JSON.stringify(tasksData));
            count.innerText = tasks.length;
        })
    

        
       

    }))
}


addDragEventsOneColumn(todo);
addDragEventsOneColumn(progress);
addDragEventsOneColumn(done);


/* modal related logic*/


const toggleModalButton = document.querySelector("#toggle-modal")
const modalBg = document.querySelector(".modal .bg")
const modal = document.querySelector(".modal")
const addTaskButton = document.querySelector("#add-new-task")


toggleModalButton.addEventListener("click", () => {
    modal.classList.toggle("active")
})

modalBg.addEventListener("click", () => {
    modal.classList.remove("active")
})

addTaskButton.addEventListener("click",()=> {
    const taskTitle = document.querySelector("#task-title-input").value
    const taskDesc = document.querySelector("#task-desc-input").value


    const div = document.createElement("div")

    div.classList.add("task")
    div.setAttribute("draggable", "true")

    div.innerHTML =`
    <h2>${taskTitle}</h2>
    <p>${taskDesc}</p>
    <button>Delete</button>
    `
    todo.appendChild(div)

    

    Columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");
        
        tasksData[ col.id ] = Array.from(tasks).map(t => {
            return{
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText
            }
        })
        localStorage.setItem("tasks", JSON.stringify(tasksData));
        count.innerText = tasks.length;
    })

    

    div.addEventListener("drag", (e) => {
        dragElement = div;
    })

    modal.classList.remove("active")
})

/* modal related logic*/