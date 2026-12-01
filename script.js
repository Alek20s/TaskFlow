function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (!task) return;

    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Task text
    const text = document.createElement("span");
    text.textContent = task;

    // Mark completed
    checkbox.onchange = () => {
        text.style.textDecoration =
            checkbox.checked ? "line-through" : "none";
    };

    // Delete button
    const button = document.createElement("button");
    button.textContent = "Delete";
    button.onclick = () => li.remove();

    li.append(checkbox, text, button);

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}