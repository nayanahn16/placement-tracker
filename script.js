let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// today's date
let todayDate = new Date().toDateString();

// save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// add task
function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Enter a task");
        return;
    }

    // prevent duplicate (optional)
    if (tasks.some(task => task.text === taskText)) {
        alert("Task already exists!");
        return;
    }

    tasks.push({
        text: taskText,
        category: document.getElementById("category").value,
        completed: false,
        date: todayDate   // ✅ important
    });

    saveTasks();
    displayTasks();

    input.value = "";
    if (task.completed) {
    span.classList.add("completed");
}
}

// display tasks
function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = "<p>No tasks added yet 🚀</p>";
        updateDashboard();
        return;
    }

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.innerText = `[${task.category}] ${task.text}`;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        // ✔ complete button
        let completeBtn = document.createElement("button");
        completeBtn.innerText = "✔";
        completeBtn.onclick = function () {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        // ❌ delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "❌";
        deleteBtn.onclick = function () {
            if (confirm("Delete this task?")) {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
            }
        };

        li.appendChild(span);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    updateDashboard(); // ✅ important
}

// update dashboard
function updateDashboard() {
    let total = tasks.length;
    let completed = tasks.filter(task => task.completed).length;
    let pending = total - completed;

    let todayDone = tasks.filter(task =>
        task.completed &&
        task.date === todayDate   // ✅ FIXED
    ).length;

    document.getElementById("total").innerText = total;
    document.getElementById("completed").innerText = completed;
    document.getElementById("pending").innerText = pending;
    document.getElementById("progress").innerText = `${completed}/${total}`;
    document.getElementById("today").innerText = todayDone;

    // progress bar
    let percent = total === 0 ? 0 : (completed / total) * 100;
    document.getElementById("progressFill").style.width = percent + "%";

    updateStreak(todayDone);
}

// streak logic
function updateStreak(todayDone) {
    let streak = parseInt(localStorage.getItem("streak")) || 0;
    let lastDate = localStorage.getItem("lastDate");

    if (todayDone > 0) {
        if (lastDate === todayDate) {
            // already counted today
        } else {
            let yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            if (lastDate === yesterday.toDateString()) {
                streak++;
            } else {
                streak = 1;
            }

            localStorage.setItem("streak", streak);
            localStorage.setItem("lastDate", todayDate);
        }
    }

    document.getElementById("streak").innerText = streak;
}

// load tasks on start
displayTasks();
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});