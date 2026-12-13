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
    else if (operator === '/'){
        if (number2 === 0)
            return "MATH ERROR";
        else
            return divide(number, number2);
    }
        
    else if (operator === '%')
        return modulo(number, number2);
    
        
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
                    button.textContent !== '%' &&
                    button.textContent !== '.'){
                        displayContainer.textContent =firstNumber;
                        firstNumber += button.textContent;
                        displayContainer.textContent += button.textContent;
                    }
                    
                    
                    
                else if (button.textContent === '+' ||
                    button.textContent === '-' ||
                    button.textContent === '*' ||
                    button.textContent === '/' ||
                    button.textContent === '%'
                ) { if(operator === '' && firstNumber !== ''){
                    displayContainer.textContent = '';
                    operator = button.textContent;
                    displayContainer.textContent = operator;
                }
                    else if (operator !== '' && secondNumber !==''){
                        firstNumber = String(operate(Number(firstNumber), operator, Number(secondNumber)));
                        operator = button.textContent;
                        secondNumber = '';
                        displayContainer.textContent = operator;

                    }
                    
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
                    button.textContent !== '%' &&
                    button.textContent !== '.'
                ){  
                    displayContainer.textContent = '';                    
                    secondNumber += button.textContent;
                    displayContainer.textContent += secondNumber;
                }

                else if (button.textContent === '+/-'){
                    if (firstNumber !== '' && operator === ''){
                        
                        if(firstNumber.startsWith('-')){
                            firstNumber = firstNumber.slice(1);
                            displayContainer.textContent = firstNumber;
                        }
                        else{
                            firstNumber = '-'+firstNumber;
                         displayContainer.textContent = firstNumber;
                        }
                    }
                    
                    
                    else if (secondNumber !== ''){
                        if(secondNumber.startsWith('-')){
                           secondNumber = secondNumber.slice(1);
                            displayContainer.textContent = secondNumber;
                        }
                        else{
                            secondNumber = '-'+secondNumber;
                         displayContainer.textContent = secondNumber;
                        }
                        
                    }

                }
                else if (button.textContent === '.'){
                    if (operator === ''){
                        if (!firstNumber.includes('.')){
                        firstNumber += '.';
                        displayContainer.textContent = firstNumber;
                    }
                } else {
                    if (!secondNumber.includes('.')){
                        secondNumber += '.';
                        displayContainer.textContent = secondNumber;
                    }
                }     
            }
                      
                else if (button.textContent === '=' && secondNumber !== ''){
                    displayContainer.textContent = '';
                     displayContainer.textContent = String(operate(Number(firstNumber), operator, Number(secondNumber)));
                     if (displayContainer.textContent !== "MATH ERROR" ){

                        firstNumber = displayContainer.textContent;
                        secondNumber = '';
                        operator = '';

                     }
                     else {
                        firstNumber = '';
                        secondNumber = '';
                        operator = '';
                     }
                     
                }

                else if (button.textContent === 'DEL'){
                    if (firstNumber !== '' && operator === ''){
                        firstNumber = firstNumber.slice(0, -1);
                        displayContainer.textContent = firstNumber;
                    }
                    else if (operator !== '' && secondNumber === ''){
                        operator = '';
                        displayContainer.textContent = operator;
                    }
                    else if (secondNumber !== ''){
                        secondNumber = secondNumber.slice(0, -1);
                        displayContainer.textContent = secondNumber;
                    }

                }

                else if (button.textContent === 'AC') {
                    firstNumber = '';
                    secondNumber = '';
                    operator = '';
                    displayContainer.textContent = '';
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

document.addEventListener("keydown", (e) => {
    const key = e.key;
    const button = [...document.querySelectorAll("button")]
                .find(btn => btn.textContent === key);
      if (button){
        button.click();
      }          
})

    
   


