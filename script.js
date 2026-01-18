let currentInput = '';
let previousValue;
let operator = '';
//let isNewOperation = false;
const calculator = document.querySelector('.calculator');
const buttons = calculator.querySelector('.buttons');
const screen = document.querySelector('.screen');
const clear = document.querySelector('.btn-decimal');



buttons.addEventListener('click', e => {
    if (e.target.classList.contains('btn-digit')) {
        currentInput += e.target.textContent
        screen.textContent = currentInput;
    }



    if (e.target.classList.contains('operator')) {
        operator = e.target.textContent;
        if (currentInput && operator) {
            previousValue = parseFloat(currentInput);
        }

        currentInput = '';
    }





    if (e.target.classList.contains('btn-equal')) {
        if (!operator) {
            return;
        }
        if (currentInput === '') {
            return;
        }

        previousValue = operate(parseFloat(previousValue), parseFloat(currentInput), operator);
        screen.textContent = previousValue;
        currentInput = '';
        operator = ''
        console.log('current:', currentInput, 'previous:', previousValue, 'oper:', operator);
    }

    if (e.target.classList.contains('btn-clear')) {
        currentInput = '';
        previousValue = 0;
        operator = '';
        screen.textContent = currentInput;
    }

    if (e.target.classList.contains('btn-decimal')) {
        if (currentInput.includes('.') || currentInput === '') {
            return;
        }

        currentInput += e.target.textContent
    }

})

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(a, b, operator) {
    let result = 0;

    if (operator == '+') {
        result = add(a, b);
    } else if (operator == '-') {
        result = subtract(a, b);
    } else if (operator == '*') {
        result = multiply(a, b);
    } else if (operator == '/') {
        result = divide(a, b);
    }

    return result;
}

