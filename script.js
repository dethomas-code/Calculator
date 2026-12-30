let firstNumber = '';
let secondNumber = '';
let operator = '';

const display = document.querySelector('#display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('#equals');
const clearButton = document.querySelector('#clear');

function appendNumber (digit) {
    if (operator === '') {
        firstNumber += digit;
        display.textContent = firstNumber;
    } else {
        secondNumber += digit;
        display.textContent = secondNumber;
    }
}

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.textContent);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (firstNumber !== '') {
            operator = button.textContent;
        }
    });
});

equalsButton.addEventListener('click', () => {
    if (firstNumber !== '' && secondNumber !== '' && operator !== '') {
        const result = operate(parseFloat(firstNumber), parseFloat(secondNumber), operator);
        display.textContent = result;
        firstNumber = result.toString();
        secondNumber = '';
        operator = '';
    }
});

clearButton.addEventListener('click', () => {
    firstNumber = '';
    secondNumber = '';
    operator = '';
    display.textContent = '';
});

function operate (a , b, operator) {
    switch (operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return null;
    }
}

function add (a, b) {
    return a + b;
}

function subtract (a, b) {
    return a - b;
}

function multiply (a, b) {
    return a * b;
}

function divide (a, b) {
    return a / b;
}
