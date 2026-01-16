let currentInput = '';
let previousValue = 0;
let operator = '';
//let isNewOperation = false;
const calculator = document.querySelector('.calculator');
const buttons = calculator.querySelector('.buttons');
const screen = document.querySelector('.screen')

buttons.addEventListener('click', e => {
    console.log(e.target.textContent);
    currentInput += e.target.textContent
    screen.textContent = currentInput;

    if (e.target.classList.contains('operator')) {
        console.log('Operator:', e.target.textContent);
        operator = e.target.textContent;
        previousValue = parseFloat(currentInput);
        currentInput = '';
        //isNewOperation = true;
        console.log('previousValue:', previousValue);
        console.log('currentInput:', currentInput);
    }

    if (e.target.classList.contains('btn-equal')) {
        //let a = parseFloat(currentInput)
        console.log('Передался оператор:', operator, 'a:', parseFloat(currentInput), 'b:', previousValue);
        currentInput = operate(previousValue, parseFloat(currentInput), operator);
        console.log(currentInput);
        screen.textContent = currentInput;
        //previousValue = currentInput;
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
    let result = 1;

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

//console.log(operate(2, 3, '*'));

