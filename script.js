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


