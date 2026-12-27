const leftInput = document.getElementById("leftNumber");
const rightInput = document.getElementById("rightNumber");
const operatorInput = document.getElementById("operator");
const button = document.getElementById("calculateButton");

button.addEventListener("click", function() {
    const leftText = leftInput.value;
    const rightText = rightInput.value;
    const operator = operatorInput.value;

    if (!/^\d+$/.test(leftText) || !/^\d+$/.test(rightText)) {
        alert("Error :(");
        return;
    }

    const left = Number(leftText);
    const right = Number(rightText);

    if (!Number.isSafeInteger(left) || !Number.isSafeInteger(right)) {
        alert("Error :(");
        return;
    }

    if ((operator === "/" || operator === "%") && right === 0) {
        alert("It's over 9000!");
        return;
    }

    let result;

    if (operator === "+") {
        result = left + right;
    } else if (operator === "-") {
        result = left - right;
    } else if (operator === "*") {
        result = left * right;
    } else if (operator === "/") {
        result = left / right;
    } else if (operator === "%") {
        result = left % right;
    }

    alert(result);
    console.log(result);
});

setInterval(function() {
    alert("Please, use me...");
}, 30000);
