const list = document.getElementById("ft_list");
const newButton = document.getElementById("newButton");

function saveTodos() {
    const todos = [];

    const items = list.querySelectorAll(".todo-item");

    items.forEach(function(item) {
        todos.push(item.textContent);
    });

    document.cookie = "todos=" +
        encodeURIComponent(JSON.stringify(todos)) +
        "; max-age=31536000; path=/";
}

function createTodo(text) {
    const item = document.createElement("div");

    item.className = "todo-item";
    item.textContent = text;

    item.addEventListener("click", function() {
        if (confirm("Do you want to remove this TO DO?")) {
            item.remove();
            saveTodos();
        }
    });

    list.prepend(item);
}

function loadTodos() {
    const cookies = document.cookie.split("; ");

    for (let cookie of cookies) {
        if (cookie.startsWith("todos=")) {
            const value = cookie.substring(6);

            try {
                const todos = JSON.parse(decodeURIComponent(value));

                if (Array.isArray(todos)) {
                    todos.forEach(function(todo) {
                        if (typeof todo === "string") {
                            createTodo(todo);
                        }
                    });
                }
            } catch (error) {
                console.log("Could not load saved TO DO list.");
            }

            break;
        }
    }
}

newButton.addEventListener("click", function() {
    const text = prompt("Enter a new TO DO:");

    if (text !== null && text.trim() !== "") {
        createTodo(text.trim());
        saveTodos();
    }
});

loadTodos();
