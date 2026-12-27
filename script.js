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
    } else if (b === "*") {
        result = multiply (a, c);
    } else if (b === "/") {
        result = divide (a, c);
    }

    return result;

}


const numButton = document.querySelector("#numberButtonContainer");
const opeButton = document.querySelector("#operatorButtonContainer");

let arrayThing = [];


numButton.addEventListener("mousedown", (event) => {

    if(event.target.classList.contains("numberButton")) {

        arrayThing.push(event.target.textContent);

    }

    console.log(arrayThing);

});


opeButton.addEventListener("mousedown", (event) => {

    if(event.target.classList.contains("operatorButton")) {

        arrayThing.push(event.target.textContent);

    }

    console.log(arrayThing);

});


