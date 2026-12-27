const colors = ["red", "green", "blue"];

let size = 200;
let colorIndex = 0;

$("#balloon").click(function() {
    size += 10;

    colorIndex = (colorIndex + 1) % 3;

    if (size > 420) {
        size = 200;
    }

    $(this).css({
        "width": size + "px",
        "height": size + "px",
        "background-color": colors[colorIndex]
    });
});

$("#balloon").mouseleave(function() {
    size -= 5;

    if (size < 200) {
        size = 200;
    }

    colorIndex = (colorIndex + 2) % 3;

    $(this).css({
        "width": size + "px",
        "height": size + "px",
        "background-color": colors[colorIndex]
    });
});
