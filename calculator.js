function input() {
    var a = Number(document.getElementById("first-number").value);
    var b = Number(document.getElementById("second-number").value);
    return [a, b];
}

function output(result) {
    var outputTag = document.getElementById("output");
    outputTag.innerHTML = String(result);

    if (result < 0) {
        outputTag.className = "negative";
    } else {
        outputTag.className = "";
    }
}

function addition() {
    var values = getValues();
    var result = values[0] + values[1];
    displayResult(result);
}

function subtraction() {
    var values = getValues();
    var result = values[0] - values[1];
    displayResult(result);
}

function multiplication() {
    var values = getValues();
    var result = values[0] * values[1];
    displayResult(result);
}

function division() {
    var values = getValues();
    if (values[1] === 0) {
        document.getElementById("output").innerHTML = "Cannot divide by zero";
        document.getElementById("output").className = "negative";
        return;
    }
    var result = values[0] / values[1];
    displayResult(result);
}

function power() {
    var values = getValues();
    var base = values[0];
    var exponent = values[1];
    var result = 1;

    for (var i = 0; i < exponent; i++) {
        result = result * base;
    }

    displayResult(result);
}

function clear() {
    document.getElementById("first-number").value = "";
    document.getElementById("second-number").value = "";
    document.getElementById("output").innerHTML = "";
    document.getElementById("output").className = "";
}
