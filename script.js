let currentExpression = [];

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

function operate(a, b, c) {

    let result;

    if (b === "+") {
        result = add(a, c);
    } else if (b === "-") {
        result = subtract (a, c);
    } else if (b === "x") {
        result = multiply (a, c);
    } else if (b === "/") {
        result = divide (a, c);
    }

    return result;

}


function expressionChecker(array) {

    let amount = array.reduce((accumulator, value) => {

        const operators = ["+", "-", "x", "/"];

        if(operators.includes(value)) {

            return accumulator + 1;

        }

        return accumulator;

    }, 0);

    return amount;

}


const numButton = document.querySelector("#numberButtonContainer");
const opeButton = document.querySelector("#operatorButtonContainer");


numButton.addEventListener("mousedown", (event) => {

    if(event.target.classList.contains("numberButton")) {

        currentExpression.push(event.target.textContent.trim());

    }

    console.log(currentExpression);

});


opeButton.addEventListener("mousedown", (event) => {

    if(event.target.classList.contains("operatorButton")) {

        if(event.target.textContent.trim() === "=") {

            let amount = expressionChecker(currentExpression);

            console.log(amount);

        } else {

            currentExpression.push(event.target.textContent.trim());

        };

    }

    console.log(currentExpression);

});



