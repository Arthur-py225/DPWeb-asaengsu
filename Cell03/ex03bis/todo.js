function saveTodos() {
    const todos = [];

    $("#ft_list .todo-item").each(function() {
        todos.push($(this).text());
    });

    document.cookie = "todos=" +
        encodeURIComponent(JSON.stringify(todos)) +
        "; max-age=31536000; path=/";
}

function createTodo(text) {
    const item = $("<div></div>");

    item.addClass("todo-item");
    item.text(text);

    item.click(function() {
        if (confirm("Do you want to remove this TO DO?")) {
            item.remove();
            saveTodos();
        }
    });

    $("#ft_list").prepend(item);
}

function loadTodos() {
    const cookies = document.cookie.split("; ");

    for (let cookie of cookies) {
        if (cookie.startsWith("todos=")) {
            const value = cookie.substring(6);

            try {
                const todos = JSON.parse(decodeURIComponent(value));

                if (Array.isArray(todos)) {
                    for (let i = todos.length - 1; i >= 0; i--) {
                        if (typeof todos[i] === "string") {
                            createTodo(todos[i]);
                        }
                    }
                }
            } catch (error) {
                console.log("Could not load saved TO DO list.");
            }

            break;
        }
    }
}

$("#newButton").click(function() {
    const text = prompt("Enter a new TO DO:");

    if (text !== null && text.trim() !== "") {
        createTodo(text.trim());
        saveTodos();
    }
});

loadTodos();
