document.addEventListener("DOMContentLoaded", function() {
let button1 = document.getElementById("btn1");
button1.onclick = function() {
    display.value += "1";
};
let button2 = document.getElementById("btn2");
button2.onclick = function() {
  display.value += "2"
}
let button3 = document.getElementById("btn3");
button3.onclick = function() {
  display.value += "3"
}
let button4 = document.getElementById("btn4");
button4.onclick = function() {
  display.value += "4"
}
let button5 = document.getElementById("btn5");
button5.onclick = function() {
  display.value += "5"
}
let button6 = document.getElementById("btn6");
button6.onclick = function() {
  display.value += "6"
}
let button7 = document.getElementById("btn7");
button7.onclick = function() {
  display.value += "7"
}
let button8 = document.getElementById("btn8");
button8.onclick = function() {
  display.value += "8"
}
let button9 = document.getElementById("btn9");
button9.onclick = function() {
  display.value += "9"
}
let button0 = document.getElementById("btn0");
button0.onclick = function() {
  display.value += "0"
}
let operator = "";

let buttonAdd = document.getElementById("btnadd");

buttonAdd.onclick = function() {
    display.value += "+";
};
let buttonEqual = document.getElementById("btnEqual");

buttonEqual.onclick = function() {
    let calculation = display.value;
    calculation = calculation.replace(/×/g, "*");
    calculation = calculation.replace(/÷/g, "/");
    display.value = eval(calculation);
};
let buttonSubtract = document.getElementById("btnSubtract");

buttonSubtract.onclick = function() {
    display.value += "-";
};
let buttonMultiply = document.getElementById("btnMultiply");

buttonMultiply.onclick = function() {
    display.value += "×";
};
let btnDivide = document.getElementById("btnDivide");

btnDivide.onclick = function() {
    display.value += "÷";
};
let buttonDecimal = document.getElementById("btnDecimal");

buttonDecimal.onclick = function() {
    if (display.value.includes(".") === false) {
        display.value += ".";
    }
};
let buttonDelete = document.getElementById("btnDelete");

buttonDelete.onclick = function() {
    display.value = display.value.slice(0, -1);
};
let buttonBrackets = document.getElementById("btnBrackets");
let bracketOpen = true;

buttonBrackets.onclick = function() {
    if (bracketOpen === true) {
        display.value += "(";
        bracketOpen = false;
    } else {
        display.value += ")";
        bracketOpen = true;
    }
};
});
