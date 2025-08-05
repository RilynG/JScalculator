/**
 * JavaScript Calculator
 * by Rilyn Griffin
 */

// Variable declaration
let x=[];
let equation = [];
let lastOp = 0;
let currentnum;
let firstvar;
let operator;
var answer = 0;
let holdnum;
let checkifoperater
// Boolean declaration
var sqrtof = "false";
var power = "false";
var div1 = "false";
var calcperc = "false";

/**
 * Calculate_percentage 
 * a function that convert the entered number into 
 * its percentage by dividing the current entered 
 * number by 100
 */
function calculate_percentage() {
    calcperc = "true";
    holdnum = currentnum;
    currentnum = currentnum/100;
    document.getElementById("box").innerHTML = equation.join("") + x.join("")+"%";
    if (equation == 0 && x == 0) {
        document.getElementById("box").innerHTML = answer+"%";
    }
    console.log(document.getElementById("box"))
}
/**
 * clear_entry
 * a function that clears only the current entry
 * does not clear the previous operation
 */
function clear_entry() {
    document.getElementById("box").innerHTML = "";
    x=[];
    currentnum=0;
    firstvar=0;
    equation=[];
    operator='';
}
/**
 * button_clear
 * a function that clears all entries
 * this includes previous and current
 */
function button_clear() {
    document.getElementById("box").innerHTML = "";
    document.getElementById("last_operation_history").innerHTML = "";
    x=[];
    currentnum=0;
    firstvar=0;
    equation=[];
    lastOp=0;
    operator='';
    answer=0;
}
/**
 * backspace_remove
 * a function that removes the most recent entry
 */
function backspace_remove() {
    if (x != 0) {
        x.pop();
        document.getElementById("box").innerHTML = equation.join("") + x.join("");
    }
    else {
        checkifoperater = equation.pop();
        if (checkifoperater == '+' || checkifoperater == '-' || checkifoperater == '*' || checkifoperater == '/') {
            operator = '';
        }
        document.getElementById("box").innerHTML = equation.join("");
    }
}
/**
 * division_one
 * a function that divides a number by 1
 * by dividing 1 by the current number
 */
function division_one() {
    div1 = "true";
    holdnum = currentnum;
    currentnum = 1/currentnum;
    document.getElementById("box").innerHTML = equation.join("") + "1/"+x.join("");
    if (equation == 0 && x == 0) {
        document.getElementById("box").innerHTML = "1/"+answer;
    }
    console.log(document.getElementById("box"))
}
/**
 * power_of
 * a function that squares a number
 * by multiplying the current number by itself
 */
function power_of() {
    power = "true";
    holdnum = currentnum;
    currentnum = currentnum*currentnum;
    document.getElementById("box").innerHTML = equation.join("") + x.join("")+"²";
    if (equation == 0 && x == 0) {
        document.getElementById("box").innerHTML = answer+"²";
    }
}
/**
 * square_root
 * a function that takes the squareroot of a number
 * by using VS built in Math.sqrt of the current number
 */
function square_root() {
    sqrtof = "true";
    holdnum = currentnum;
    currentnum = Math.sqrt(currentnum);
    document.getElementById("box").innerHTML = equation.join("") +"√"+x.join("");
    if (equation == 0 && x == 0) {
        document.getElementById("box").innerHTML ="√"+answer;
        holdnum = answer;
    }
}
/**
 * plus_minus
 * a function that turns a number postive or negative
 * by multiplying the current number times -1
 */
function plus_minus() {
    holdnum = currentnum;
    currentnum = currentnum * -1;
    if (equation == 0 && x==0) {
        console.log(currentnum, holdnum, equation, x);
        if (Math.sign(holdnum) == -1) {
            document.getElementById("box").innerHTML = answer;
            holdnum = answer;
        }
        else if (Math.sign(holdnum) == 1) {
            document.getElementById("box").innerHTML = "-"+answer;
            holdnum = answer;
        }
    }
    else if (Math.sign(holdnum) == -1) {
        document.getElementById("box").innerHTML = equation.join("") + x.join("");
    }
    else if (Math.sign(holdnum) == 1) {
        document.getElementById("box").innerHTML = equation.join("") + "-"+x.join("");
    }
}
/**
 * button_number
 * the main function of the calculator
 * takes the input off button presses 
 * and saves the number in multiply arrays
 * all later pushed into one equation
 * then also solves the equation based of the operation
 */
function button_number(button) {
    if (button != '+' && button != '-' && button != '*' && button != '/' && button != '=') {
        x.push(button);
        currentnum = x.join("");
        document.getElementById("box").innerHTML = equation.join("") + x.join("");
    }
    else if (button == '+' || button == '-' || button == '*' || button == '/') {
        operator = button;
        x = [];
        firstvar = currentnum;
        equation.push(currentnum);
        equation.push(operator);
        document.getElementById("box").innerHTML = equation.join("");
    }
    else if (button == '=') {
        var xone = parseFloat(firstvar);
        var xtwo = parseFloat(currentnum);
        equation.push(currentnum);
        document.getElementById("last_operation_history").innerHTML = equation.join("");
        lastOp = equation.join("");
        if (operator == '+') {
            answer = xone + xtwo;
            document.getElementById("box").innerHTML = answer;
            operator = '';
        }
        else if (operator == '-') {
            answer = xone - xtwo;
            document.getElementById("box").innerHTML = answer;
            operator = '';
        }
        else if (operator == '*') {
            answer = xone * xtwo;
            document.getElementById("box").innerHTML = answer;
            operator = '';
        }
        else if (operator == '/') {
            answer = xone / xtwo;
            document.getElementById("box").innerHTML = answer;
            operator = '';
        }
        else if (div1 == "true") {
            div1 = "false";
            answer = equation.join("");
            document.getElementById("box").innerHTML = answer;
            equation.pop;
            document.getElementById("last_operation_history").innerHTML = "1/"+holdnum;
        }
        else if (power == "true") {
            power="false";
            answer = equation.join("");
            document.getElementById("box").innerHTML = answer;
            equation.pop;
            document.getElementById("last_operation_history").innerHTML = holdnum + "²";
        }
        else if (sqrtof == "true") {
            sqrtof="false";
            answer = equation.join("");
            document.getElementById("box").innerHTML = answer;
            equation.pop;
            document.getElementById("last_operation_history").innerHTML = "√"+holdnum;
        }
        else if (calcperc == "true") {
            calcperc="false";
            answer = equation.join("");
            document.getElementById("box").innerHTML = answer;
            equation.pop;
            document.getElementById("last_operation_history").innerHTML = holdnum+"%";
        }
        x = [];
        equation = [];
        currentnum = answer;
    }
}