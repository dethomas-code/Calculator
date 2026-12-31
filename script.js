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

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (firstNumber !== '') {
            evaluate();
            if (firstNumber !== '') {
                operator = button.textContent;
            }
        }
    });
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
    display.textContent = '';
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
