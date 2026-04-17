const display = document.getElementById("display");
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

const appendNumber = (number) => {
    if (waitingForSecondNumber === true) {
        display.innerText = number;
        waitingForSecondNumber = false;
    } else {
    if (display.innerText === "0") {
        display.innerText = number;
    }
    else {
        display.innerText += number;
    }
    }
}

const clearDisplay = () => {
    display.innerText = "0"
}

const deleteLast = () => {
    if (display.innerText.length > 1) {
        display.innerText = display.innerText.slice(0, -1);
    }
    else {
        display.innerText = "0";
    }
}

const handleOperator = (nextOperator) => {
    const inputValue = parseFloat(display.innerText);
    if (firstNumber === null) {
        firstNumber = inputValue;
    }
    operator = nextOperator;
    waitingForSecondNumber = true;
}

const calculate = () => {
    if (operator === null) return;
    const secondValue = parseFloat(display.innerText);
    let result = 0;
    if (operator === '+') {
        result = firstNumber + secondValue;
    } else if (operator === '-') {
        result = firstNumber - secondValue;
    } else if (operator === '*') {
        result = firstNumber * secondValue;
    } else if (operator === '/') {
        result = firstNumber / secondValue;
    }
    else if (operator === 'pow') {
        result = Math.pow(firstNumber, secondValue);
    } else if (operator === 'mod') {
        result = firstNumber % secondValue;
    }
    display.innerText = result;
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
}
    
const square = () => {
    const currentValue = parseFloat(display.innerText);
    display.innerText = Math.pow(currentValue, 2);
    waitingForSecondNumber = true;
}

const sqrt = () => {
    const currentValue = parseFloat(display.innerText);
    if (currentValue < 0) {
        display.innerText = "Invalid input";
    }
    else {
        display.innerText = Math.sqrt(currentValue);
    }
    waitingForSecondNumber = true;
}

const fraction = () => {
    const currentValue = parseFloat(display.innerText);
    if (currentValue === 0) {
        display.innerText = "Cannot divide by zero";
    } else {
        display.innerText = 1 / currentValue;
    }
    waitingForSecondNumber = true;
}

const abs = () => {
    const currentValue = parseFloat(display.innerText);
    display.innerText = Math.abs(currentValue);
    waitingForSecondNumber = true;
}

const appendConstant = (constant) => {
    if (constant === 'pi') {
        display.innerText = Math.PI;
    } else if (constant === 'e') {
        display.innerText = Math.E;
    }
    waitingForSecondNumber = true;
}

const adjustFontSize = () => {
    const length = display.innerText.length;
    
    if (length > 15) {
        display.style.fontSize = "1.2em";
    } else if (length > 10) {
        display.style.fontSize = "1.7em";
    } else {
        display.style.fontSize = "2.5em";
    }
}

const observer = new MutationObserver(() => {
    adjustFontSize();
});
observer.observe(display, { childList: true, characterData: true, subtree: true });

const log = () => {
    const currentValue = parseFloat(display.innerText);
    if (currentValue <= 0) {
        display.innerText = "Invalid input";
    } else {
        display.innerText = Math.log10(currentValue);
    }
    waitingForSecondNumber = true;
}

const ln = () => {
    const currentValue = parseFloat(display.innerText);
    if (currentValue <= 0) {
        display.innerText = "Invalid input";
    } else {
        display.innerText = Math.log(currentValue);
    }
    waitingForSecondNumber = true;
}

const factorial = () => {
    let n = parseFloat(display.innerText);
    if (n < 0) {
        display.innerText = "Invalid input";
        return;
    }
    if (n === 0 || n === 1) {
        display.innerText = "1";
        return;
    }
    
    let result = 1;
    for (let i = n; i > 1; i--) {
        result *= i;
    }
    display.innerText = result;
    waitingForSecondNumber = true;
}

const toggleSign = () => {
    let currentValue = parseFloat(display.innerText);
    display.innerText = currentValue * -1;
}

const powerOfTen = () => {
    let currentValue = parseFloat(display.innerText);
    display.innerText = Math.pow(10, currentValue);
    waitingForSecondNumber = true;
}

const appendExp = () => { 
    if (display.innerText === "0") {
        display.innerText = "0.e+";
    }  
    else if (!display.innerText.includes('e')) {
        display.innerText += 'e+';
    }
}