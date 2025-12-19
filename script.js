// Ρολόι πάνω δεξιά με μορφή 16/8/2025
function updateDateTime() {
    const now = new Date();
    const date = now.toLocaleDateString('el-GR'); // Επιστρέφει μορφή ΗΗ/ΜΜ/ΕΕΕΕ
    const time = now.toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('datetime').textContent = `${date} - ${time}`;
}
setInterval(updateDateTime, 1000);

// Φόρτωση tasks κατά το άνοιγμα
window.onload = () => {
    updateDateTime();
    loadTasks();
};

async function addTask() {
    let taskInput = document.getElementById("new-task");
    let taskValue = taskInput.value.trim();
    if (!taskValue) return;

    try {
        const response = await fetch('http://127.0.0.1:8000/classify', { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: taskValue }) 
        });
        const data = await response.json();
        const categoryId = data.category;
        
        createTaskElement(taskValue, categoryId);
        saveTasks(); // Αποθήκευση μετά την προσθήκη
        taskInput.value = "";
    } catch (error) {
        console.error("Error:", error);
    }
}

function createTaskElement(text, category) {
    let container = document.getElementById(category);
    if (!container) {
        container = document.createElement("div");
        container.id = category;
        container.className = "category-container"; // Για καλύτερη στοίχιση στο CSS
        document.body.insertBefore(container, document.querySelector(".clear-button"));
    }

    let newP = document.createElement("p");
    newP.innerHTML = `${text} <span class="category-tag">${category}</span>`;
    
    // Λειτουργία επιλογής
    newP.onclick = function() {
        this.classList.toggle("selected");
    };
    
    container.appendChild(newP);
}

function clearTasks() {
    const selectedTasks = document.querySelectorAll("p.selected");
    if (selectedTasks.length === 0) {
        alert("Επίλεξε tasks για διαγραφή κάνοντας κλικ πάνω τους!");
        return;
    }
    selectedTasks.forEach(task => task.remove());
    saveTasks(); // Ενημέρωση αποθήκευσης μετά τη διαγραφή
}

// LocalStorage Λειτουργίες
function saveTasks() {
    const tasks = [];
    document.querySelectorAll("p").forEach(p => {
        tasks.push({
            text: p.childNodes[0].textContent.trim(),
            category: p.querySelector(".category-tag").textContent
        });
    })
}