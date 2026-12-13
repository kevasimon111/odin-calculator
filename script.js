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
function modulo (a, b) {
    return a%b;
}

function operate (number, operator, number2) {
    if (operator === '+')
        return add(number, number2);
    else if (operator === '-')
        return subtract(number, number2);
    else if (operator === '*')
        return multiply(number, number2);
    else if (operator === '/')
        return divide(number, number2);
    else if (operator === '%');
}

const displayContainer = document.querySelector("#display");
      displayContainer.className = "display";
      displayContainer.textContent = '';

let firstNumber = '';
let  secondNumber = '';
let operator = '';


const buttonLables = ["7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+"
    ,"AC","+/-", "%", "DEL" ]; 

let index = 0;
const buttonGrid = document.querySelector("#buttons");
    for(let i = 0; i < 5; i++){
        const buttonRow = document.createElement("div");
        buttonRow.className = "row";
        for (let j = 0; j < 4; j++){
            const button = document.createElement("button")
            button.className = "button";
            button.textContent = buttonLables[index]
            button.addEventListener("mouseenter", () =>{
            button.style.borderColor = "white";
            })
            button.addEventListener("mouseout", () => {
            button.style.borderColor = "black";
            })
            button.addEventListener("click", () => {
                if (operator === '' &&
                    button.textContent !== '+' &&
                    button.textContent !== '-' &&
                    button.textContent !== '*' &&
                    button.textContent !== '/' &&
                    button.textContent !=='=' &&
                    button.textContent !== 'AC' &&
                    button.textContent !== 'DEL' &&
                    button.textContent !== '+/-' &&
                    button.textContent !== '%'){
                        firstNumber += button.textContent;
                        displayContainer.textContent += button.textContent;
                    }
                    
                    
                    
                else if (button.textContent === '+' ||
                    button.textContent === '-' ||
                    button.textContent === '*' ||
                    button.textContent === '/' ||
                    button.textContent === '%'
                ) { 
                    displayContainer.textContent = '';
                    operator = button.textContent;
                    displayContainer.textContent = operator;
                }
                    
                else if (operator !== '' &&
                    button.textContent !== '+' &&
                    button.textContent !== '-' &&
                    button.textContent !== '*' &&
                    button.textContent !== '/' &&
                    button.textContent !=='=' &&
                    button.textContent !== 'AC' &&
                    button.textContent !== 'DEL' &&
                    button.textContent !== '+/-' &&
                    button.textContent !== '%'
                ){  
                    displayContainer.textContent = '';                    
                    secondNumber += button.textContent;
                    displayContainer.textContent += secondNumber;
                }
                      
                else if (button.textContent === '='){
                    displayContainer.textContent = '';
                     displayContainer.textContent = operate(Number(firstNumber), operator, Number(secondNumber));
                }
                    

                    console.log(firstNumber);
                    console.log(secondNumber);
                    console.log(firstNumber, operator, secondNumber);
            });
            index++;
            buttonRow.appendChild(button);
        }
        buttonGrid.appendChild(buttonRow);
    }

    
   


