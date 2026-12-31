let firstNumber = '';
let secondNumber = '';
let operator = '';
let resultShown = false;

const display = document.querySelector('#display');
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('#equals');
const clearButton = document.querySelector('#clear');
const decimalButton = document.querySelector('.decimal');
const backspaceButton = document.querySelector('.backspace');

function appendNumber (digit) {
    if (resultShown === true && operator === '') {
        firstNumber = '';
    }
    resultShown = false;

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

function chooseOperator(symbol) {
    if (firstNumber !== '') {
        evaluate();
        if (firstNumber !== '') {
            operator = symbol;
        }
    }
}


operatorButtons.forEach(button => {
    button.addEventListener('click', () => chooseOperator(button.textContent));
});

function evaluate() {
    if (operator === "/" && parseFloat(secondNumber) === 0) {
        display.textContent = 'Nice try! 😏';
        firstNumber = '';
        secondNumber = '';
        operator = '';
        resultShown = true;
        return;
    }

    if (firstNumber !== '' && secondNumber !== '' && operator !== '') {
        const result = roundResult(operate(parseFloat(firstNumber), parseFloat(secondNumber), operator));
        display.textContent = result;
        firstNumber = result.toString();
        secondNumber = '';
        operator = '';
        resultShown = true;
    }
}

equalsButton.addEventListener('click', evaluate);

clearButton.addEventListener('click', () => {
    firstNumber = '';
    secondNumber = '';
    operator = '';
    resultShown = false;
    display.textContent = '0';
});

function appendDecimal() {
    if (resultShown === true && operator === '') {
        firstNumber = '';
    }
    resultShown = false;

    if (operator === '') {
        if (!firstNumber.includes('.')) {
            firstNumber += firstNumber === '' ? '0.' : '.';
            display.textContent = firstNumber;
        }
    } else {
        if (!secondNumber.includes('.')) {
            secondNumber += secondNumber === '' ? '0.' : '.';
            display.textContent = secondNumber;
        }
    }
}

decimalButton.addEventListener('click', appendDecimal);

function backspace() {
    if (resultShown === true && operator === '') {
        return;
    }

    if (operator === '') {
        firstNumber = firstNumber.slice(0, -1);
        display.textContent = firstNumber || '0';
    } else {
        secondNumber = secondNumber.slice(0, -1);
        display.textContent = secondNumber || '0';
    }
}

backspaceButton.addEventListener('click', backspace);

document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (key === 'Enter' || key === '/') {
        event.preventDefault();
    }
    if (/^[0-9]$/.test(key)) {
        appendNumber(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
        chooseOperator(key);
    } else if (key === 'Enter' || key === '=') {
        evaluate();
    } else if (key === 'Backspace') {
        backspace();
    } else if (key === 'Escape') {
        clearButton.click();
    } else if (key === '.') {
        appendDecimal();
    }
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

function roundResult (number) {
    return Math.round(number * 100000000) / 100000000;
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
