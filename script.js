const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const category = document.getElementById("category");

const taskContainer = document.getElementById("taskContainer");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");
const completionRate = document.getElementById("completionRate");

const progressFill = document.getElementById("progressFill");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* -------------------- */
/* SAVE TASKS */
/* -------------------- */

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

/* -------------------- */
/* UPDATE STATS */
/* -------------------- */

function updateStats() {

    const total = tasks.length;

    const completed =
        tasks.filter(task => task.completed).length;

    const active =
        total - completed;

    const percentage =
        total === 0
            ? 0
            : Math.round((completed / total) * 100);

    totalTasks.textContent = total;
    activeTasks.textContent = active;
    completedTasks.textContent = completed;
    completionRate.textContent =
        percentage + "%";

    progressFill.style.width =
        percentage + "%";
}

/* -------------------- */
/* RENDER TASKS */
/* -------------------- */

function renderTasks() {

    taskContainer.innerHTML = "";

    tasks.forEach((task, index) => {

        const card =
            document.createElement("div");

        card.classList.add("task-card");

        card.innerHTML = `
        
        <div class="task-top">

            <div>

                <div class="task-title">
                    ${task.text}
                </div>

                <div class="task-date">
                    📅 ${task.date || "No Date"}
                </div>

            </div>

            <div>
                ${task.priority}
            </div>

        </div>

        <div>
            📂 ${task.category}
        </div>

        <div class="task-actions">

            <button
            class="complete-btn"
            onclick="toggleTask(${index})">

                ${
                    task.completed
                    ? "Undo"
                    : "Complete"
                }

            </button>

            <button
            class="delete-btn"
            onclick="deleteTask(${index})">

                Delete

            </button>

        </div>

        `;

        if(task.completed){
            card.style.opacity = "0.7";
        }

        taskContainer.appendChild(card);

    });

    updateStats();
    saveTasks();
}

/* -------------------- */
/* ADD TASK */
/* -------------------- */

taskForm.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        const newTask = {

            text:
                taskInput.value,

            date:
                dueDate.value,

            priority:
                priority.value,

            category:
                category.value,

            completed:
                false

        };

        tasks.push(newTask);

        renderTasks();

        taskForm.reset();

    }
);

/* -------------------- */
/* COMPLETE TASK */
/* -------------------- */

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    renderTasks();

}

/* -------------------- */
/* DELETE TASK */
/* -------------------- */

function deleteTask(index){

    tasks.splice(index,1);

    renderTasks();

}

/* -------------------- */
/* INITIAL LOAD */
/* -------------------- */

renderTasks();


/* ==================== */
/* SEARCH TASKS */
/* ==================== */

const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener(
    "input",
    function(){

        const value =
        searchInput.value.toLowerCase();

        const cards =
        document.querySelectorAll(".task-card");

        cards.forEach(card=>{

            const text =
            card.innerText.toLowerCase();

            if(text.includes(value)){
                card.style.display="block";
            }
            else{
                card.style.display="none";
            }

        });

    }
);

/* ==================== */
/* FILTER TASKS */
/* ==================== */

const filterButtons =
document.querySelectorAll(".filter-btn");

filterButtons.forEach(btn=>{

    btn.addEventListener(
        "click",
        function(){

            filterButtons.forEach(
                b=>b.classList.remove("active")
            );

            this.classList.add("active");

            const filter =
            this.dataset.filter;

            const cards =
            document.querySelectorAll(".task-card");

            cards.forEach((card,index)=>{

                if(filter==="all"){

                    card.style.display="block";

                }

                else if(filter==="active"){

                    card.style.display =
                    tasks[index].completed
                    ? "none"
                    : "block";

                }

                else if(filter==="completed"){

                    card.style.display =
                    tasks[index].completed
                    ? "block"
                    : "none";

                }

            });

        }
    );

});

/* ==================== */
/* THEME TOGGLE */
/* ==================== */

const themeToggle =
document.getElementById("themeToggle");

themeToggle.addEventListener(
    "click",
    ()=>{

        document.body.classList.toggle(
            "light-mode"
        );

        if(
            document.body.classList.contains(
                "light-mode"
            )
        ){
            themeToggle.textContent="☀️";
        }
        else{
            themeToggle.textContent="🌙";
        }

    }
);

/* ==================== */
/* NOTES SAVE */
/* ==================== */

const notesArea =
document.getElementById("notesArea");

notesArea.value =
localStorage.getItem("notes") || "";

notesArea.addEventListener(
    "input",
    ()=>{

        localStorage.setItem(
            "notes",
            notesArea.value
        );

    }
);

/* ==================== */
/* DYNAMIC GREETING */
/* ==================== */

const greeting =
document.getElementById("greeting");

const hour =
new Date().getHours();

if(hour < 12){

    greeting.textContent =
    "Good Morning ☀️";

}
else if(hour < 18){

    greeting.textContent =
    "Good Afternoon 🌤️";

}
else{

    greeting.textContent =
    "Good Evening 🌙";

}

/* ==================== */
/* POMODORO TIMER */
/* ==================== */

const timerDisplay =
document.getElementById("timer");

const startTimerBtn =
document.getElementById("startTimer");

const pauseTimerBtn =
document.getElementById("pauseTimer");

const resetTimerBtn =
document.getElementById("resetTimer");

let timeLeft = 25 * 60;
let timerInterval = null;

function updateTimer(){

    const minutes =
    Math.floor(timeLeft / 60);

    const seconds =
    timeLeft % 60;

    timerDisplay.textContent =
    `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

}

startTimerBtn.addEventListener(
    "click",
    ()=>{

        if(timerInterval) return;

        timerInterval =
        setInterval(()=>{

            if(timeLeft > 0){

                timeLeft--;
                updateTimer();

            }
            else{

                clearInterval(timerInterval);
                timerInterval = null;

                alert(
                    "🎉 Pomodoro Session Complete!"
                );

            }

        },1000);

    }
);

pauseTimerBtn.addEventListener(
    "click",
    ()=>{

        clearInterval(timerInterval);
        timerInterval = null;

    }
);

resetTimerBtn.addEventListener(
    "click",
    ()=>{

        clearInterval(timerInterval);

        timerInterval = null;

        timeLeft = 25 * 60;

        updateTimer();

    }
);

updateTimer();

/* ==================== */
/* STREAK COUNTER */
/* ==================== */

const streakCount =
document.getElementById("streakCount");

let streak =
parseInt(
localStorage.getItem("streak")
) || 0;

function updateStreak(){

    streakCount.textContent =
    `${streak} Days`;

}

updateStreak();

/* ==================== */
/* PRODUCTIVITY LEVEL */
/* ==================== */

const productivityLevel =
document.getElementById(
    "productivityLevel"
);

function updateLevel(){

    const completed =
    tasks.filter(
        task=>task.completed
    ).length;

    let level = "Beginner";

    if(completed >= 5){
        level = "Focused";
    }

    if(completed >= 15){
        level = "Pro";
    }

    if(completed >= 30){
        level = "Master";
    }

    productivityLevel.textContent =
    level;

}

updateLevel();

/* ==================== */
/* ACHIEVEMENTS */
/* ==================== */

function checkAchievements(){

    const completed =
    tasks.filter(
        task=>task.completed
    ).length;

    const badges =
    document.querySelectorAll(".badge");

    if(completed >= 1){

        badges[0].style.opacity = "1";

    }

    if(completed >= 7){

        badges[1].style.opacity = "1";

    }

    if(completed >= 20){

        badges[2].style.opacity = "1";

    }

}

/* ==================== */
/* OVERRIDE RENDER */
/* ==================== */

const oldRenderTasks =
renderTasks;

renderTasks = function(){

    oldRenderTasks();

    updateLevel();

    checkAchievements();

};