let currentExpression = [];

const numButton = document.querySelector("#numberButtonContainer");
const opeButton = document.querySelector("#operatorButtonContainer");
const screen = document.querySelector("#screen");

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

function expressionHandler(value) {

    currentExpression.push(value);

}

function duplicateOperatorChecker(value) {

    if (value > 1) {

        screen.textContent = "Malformed Expression";

        return 0;

    } else {

        return 1;

    }

}


function expressionSplitter() {

    const plusPlace = currentExpression.indexOf("+");
    const minusPlace = currentExpression.indexOf("-");
    const multPlace = currentExpression.indexOf("x");
    const divPlace = currentExpression.indexOf("/");

    let leftSide = [];
    let rightSide = [];
    let operator;

    if (plusPlace >= 1) {

        leftSide = currentExpression.slice(0, plusPlace);
        rightSide = currentExpression.slice(plusPlace + 1);

        operator = "+";

    } else if (minusPlace >= 1) {

        leftSide = currentExpression.slice(0, minusPlace);
        rightSide = currentExpression.slice(minusPlace + 1);

        operator = "-";

    } else if (multPlace >= 1) {

        leftSide = currentExpression.slice(0, multPlace);
        rightSide = currentExpression.slice(multPlace + 1);

        operator = "x";

    } else if (divPlace >= 1) {

        leftSide = currentExpression.slice(0, divPlace);
        rightSide = currentExpression.slice(divPlace + 1);

        operator = "/";

    }


    return [leftSide, operator, rightSide];

}


function calculateExpression(a) {

    // Does everything basically, the hub of everything

    let expressionNum = expressionChecker(currentExpression);

    let dupeChecker = duplicateOperatorChecker(expressionNum);

    if (dupeChecker === 1) {



    } else {

        return;

    }



}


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



