// Load the list of tasks when the page is loaded
document.addEventListener("DOMContentLoaded", function() {
    loadData();
});

// Load all tasks from database and display them
async function loadData() {
    // Get list of tasks
    const data = await fetchBuilder("readAll", null, null);
    // Display tasks
    data.forEach(element => {
        afficherTache(element.task_id, element.task_name, element.task_desc, element.status_id, element.status_name);
   });
};

// Add a task to database and list
async function addTask() {
    // Recuperation of the values
    var name = document.getElementById("task-name").value;

    // Creation of the task
    await fetchBuilder("create", null,name);

    // Clear the input fields
    document.getElementById("task-list").innerHTML = "";
    document.getElementById("task-name").value = "";
    loadData();
};

// Modify a task to database and list
async function modifyTask(id) {
    // Recuperation of the values
    var name = document.getElementById("taskName").value;
    var desc = document.getElementById("taskDescription").value;
    var statusId = document.getElementById("taskStatus").selectedIndex + 1;

    // Update of the task
    await fetchBuilder("update", id, name, desc, statusId);

    // Clear the input fields
    document.getElementById("task-list").innerHTML = "";
    name = "";
    desc = "";
    statusId.selectedIndex = null;
    closePopup();
    loadData();
};

// Delete all tasks to database and list
async function clearTasks() {
    // Delete all tasks
    await fetchBuilder("deleteAll", null);
    // Clear the list table
    document.getElementById("task-list").innerHTML = "";
}

// Delete a task to database and list
async function deleteTask(id) {
    // Delete the task
    await fetchBuilder("delete", id);
    // Reomve the task from the list
    document.getElementById("tache-" + id).remove();
}

async function getInfoTask(id) {
    const data = await fetchBuilder("read", id, null);
    console.log(data);
    document.getElementById("task-info").innerHTML = "Nom de la tâche : " + data.task_name + "<br>Description : " + data.task_desc + "<br>Statut : " + data.status_name + "<br>Date de création : " + data.created_at + "<br>Date de modification : " + data.updated_at + "<br>";
}


// Fetch builder to send request to the server
async function fetchBuilder(action, id,name, desc, statusId) {

    // Build the request
    var header = new Headers();
	header.append("Content-Type", "application/json");
	var config = {
		method: (action.includes(['readAll'])) ? "GET" : "POST",
		headers: header,
		mode: "cors",
		cache: "default"
	}
    switch(action) {
        case "readAll":
            $request = "?action=" + action;
            break;
        case "read":
            $request = "?action=" + action + "&id=" + id;
            break;
        case "create":
            $request = "?action=" + action + "&name=" + name;
            break;
        case "update":
            $request = "?action=" + action + "&id=" + id + "&name=" + name + "&desc=" + desc + "&statusId=" + statusId;
            break;
        case "delete":
            $request = "?action=" + action + "&id=" + id;
            break;
        case "deleteAll":
            $request = "?action=" + action;
        default:
            console.log("Action non reconnue");
            break;
    }
    var url = "http://localhost/projetToDo/index.php" + $request;

    // Send the request
    try {
        const response = await fetch(url, config);
        return response.json();
    } catch (error) {
        console.log(error);
    }
};

// Add a task to the list front
function afficherTache(id, name, desc, statusId, statusName) {
    var tache = document.createElement("tr");
    tache.className = "tache";
    tache.id = "tache-" + id;
    [name, desc, statusName].forEach((element) => {
        var td = document.createElement("td");
        td.innerHTML = element;
        tache.appendChild(td);
    });
    var td_button = document.createElement("td");
    var button1 = document.createElement("button");
    button1.className = "btn btn-primary";
    button1.innerHTML = "<i class='material-icons'>edit_note</i>";
    button1.addEventListener("click", function() {
        return (desc) ? openPopup(id, name, desc, statusId): openPopup(id, name, "", statusId);
    });
    button1.type = "button";
    var button2 = document.createElement("button");
    button2.className = "btn btn-danger";
    button2.innerHTML = "<i class='material-icons'>delete</i>";
    button2.setAttribute("onclick", "deleteTask(" + id + ")");
    button2.type = "button";
    var button3 = document.createElement("button");
    button3.className = "btn btn-success";
    button3.innerHTML = "<i class='material-icons'>search</i>";
    button3.type = "button";
    button3.setAttribute("onclick", "getInfoTask(" + id + ")");
    td_button.appendChild(button1);
    td_button.appendChild(button2);
    td_button.appendChild(button3);
    tache.appendChild(td_button);
    document.getElementById("task-list").appendChild(tache);
};

// open the popup to modify a task
function openPopup(id, name, desc, statusId) {
    document.getElementById("taskDescription").value = ""
    document.getElementById("button-modify-task").setAttribute("onclick", "modifyTask(" + id + ")");
    document.getElementById("popup-overlay").style.display = "block";
    document.getElementById("taskName").value = name;
    if(desc) {
        document.getElementById("taskDescription").value = desc;
    }
    document.getElementById("statut-" + statusId).setAttribute("selected", "selected");
};

// close the popup to modify a task
function closePopup() {
    document.getElementById("popup-overlay").style.display = "none";
};

// open the popup to add a task
function openAddTaskPopup() {
    document.getElementById("popupNewTask").style.display = "block";
}

// close the popup to add a task
function closeAddTaskPopup() {
    document.getElementById("popupNewTask").style.display = "none";
}