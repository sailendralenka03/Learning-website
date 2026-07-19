// ============================
// LearnFlow - script.js
// ============================

// Load Tasks
window.onload = function () {
    loadTasks();
};

// Add Task
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a study task!");
        return;
    }

    createTask(task);
    saveTask(task);

    input.value = "";
}

// Create Task
function createTask(task) {

    let li = document.createElement("li");
    li.className = "list-group-item";

    let span = document.createElement("span");
    span.innerHTML = task;

    // Mark Complete
    span.onclick = function () {

        if (span.style.textDecoration === "line-through") {
            span.style.textDecoration = "none";
            span.style.color = "#000";
        } else {
            span.style.textDecoration = "line-through";
            span.style.color = "green";
        }

    };

    // Delete Button
    let btn = document.createElement("button");

    btn.innerHTML = "Delete";

    btn.className = "btn btn-danger btn-sm";

    btn.onclick = function () {
        li.remove();
        deleteTask(task);
    };

    li.appendChild(span);
    li.appendChild(btn);

    document.getElementById("taskList").appendChild(li);

}

// Save Task
function saveTask(task) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Load Tasks
function loadTasks() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function (task) {
        createTask(task);
    });

}

// Delete Task
function deleteTask(taskText) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(function (task) {
        return task !== taskText;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Contact Form
document.addEventListener("DOMContentLoaded", function () {

    let form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            alert("Thank you! Your message has been sent successfully.");

            form.reset();

        });

    }

});

// Active Navbar
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});

// Scroll To Top Button

let topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "25px";
topBtn.style.right = "25px";
topBtn.style.width = "45px";
topBtn.style.height = "45px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#2563eb";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";
topBtn.style.zIndex = "1000";

window.addEventListener("scroll", function () {

    if (window.scrollY > 250) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// Welcome Message
setTimeout(function () {

    console.log("Welcome to LearnFlow!");

}, 1000);

// Current Year in Footer
const year = document.getElementById("year");

if (year) {

    year.innerHTML = new Date().getFullYear();

}