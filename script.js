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

    console.log(amount);

    return amount;

}

function expressionHandler(event) {

    currentExpression.push(event);

}

function calculateExpression(a) {

    // Does everything basically, the hub of everything

    expressionChecker(currentExpression);





}


const numButton = document.querySelector("#numberButtonContainer");
const opeButton = document.querySelector("#operatorButtonContainer");


numButton.addEventListener("mousedown", (event) => {

    if(event.target.classList.contains("numberButton")) {

        expressionHandler(event.target.textContent.trim());

    }

    console.log(currentExpression);

});


opeButton.addEventListener("mousedown", (event) => {

    if(event.target.classList.contains("operatorButton")) {

        if(event.target.textContent.trim() === "=") {

            calculateExpression()

        } else {

            expressionHandler(event.target.textContent.trim());

        };

    }

    console.log(currentExpression);

});



