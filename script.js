const display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        // Convert [] and {} into ()
        expression = expression
            .replace(/\[/g, "(")
            .replace(/\]/g, ")")
            .replace(/\{/g, "(")
            .replace(/\}/g, ")");

        // Convert percentage (50% -> (50/100))
        expression = expression.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

        // Evaluate expression
        let result = Function('"use strict"; return (' + expression + ')')();

        // Remove floating-point precision errors
        result = Number(result.toFixed(10));

        display.value = result;
    } catch {
        display.value = "Error";
    }
}