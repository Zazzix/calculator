let a = 0;
let b = 0;
let operator;
const calculator = document.querySelector('.calculator');
const buttons = calculator.querySelector('.buttons');
const screen = document.querySelector('.screen')

buttons.addEventListener('click', e => {
    console.log(e.target.innerHTML);
    screen.textContent += e.target.innerHTML;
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

}

