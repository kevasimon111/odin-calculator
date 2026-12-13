function add(a, b) {
    return a+b;
}

function subtract(a, b) {
    return a-b;
}

function multiply (a, b) {
    return a*b;
}

function divide (a, b) {
    return a/b;
}

function operate (number, operator, number2) {
    if (operator == add)
        return add(number, number2);
    else if (operator == subtract)
        return subtract(number, number2);
    else if (operator == multiply)
        return multiply(number, number2);
    else if (operator == divide)
        return divide(number, number2);
}

console.log(operate(5, divide, 2));

let firstNumber = '';
let  secondNumber = '';
let operator = '';


const buttonGrid = document.querySelector("#buttons");
    for(let i = 0; i < 5; i++){
        const buttonRow = document.createElement("div");
        buttonRow.className = "row";
        for (let j = 0; j < 4; j++){
            const button = document.createElement("button")
            button.className = "button";
            buttonRow.appendChild(button);
        }
        buttonGrid.appendChild(buttonRow);
    }

