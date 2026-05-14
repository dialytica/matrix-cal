/* 
 * Simple Matrix Calculator
 * 
 */

var alphabet_set = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H',
    'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U',
    'V', 'W', 'X', 'Y', 'Z'];

var counter = 0;
var matrices = document.getElementById("matrices");
var result = 0;

function createMatrix() {
    if (counter < alphabet_set.length) {
        var variable = document.createElement("div");
        variable.setAttribute("id", "matrix_" + alphabet_set[counter]);
        variable.setAttribute("class", "var_matrix");
        var varname = document.createTextNode(alphabet_set[counter] + "=");
        variable.appendChild(varname);

        var textArea = document.createElement("textarea");
        textArea.setAttribute("id", alphabet_set[counter]);
        textArea.setAttribute("class", "matrix");

        var matrixWrapper = document.createElement("div");
        matrixWrapper.setAttribute("class", "matrix_wrapper");

        matrixWrapper.appendChild(variable);
        matrixWrapper.appendChild(textArea);
        matrices.appendChild(matrixWrapper);
        counter++;
    } else {
        Notification("Sudah mencapai kapasitas matrix maksimum");
    }
}

function Notification(message) {
    var container = document.createElement("div");
    container.setAttribute("id", "mutescreen");
    var notif = document.createElement("div");
    var close_but = document.createElement("div");
    close_but.innerHTML = "<img src='assets/images/x.png' />";
    close_but.setAttribute("id", "close");
    notif.setAttribute("id", "notif");
    close_but.setAttribute("onclick", "document.getElementById('mutescreen').parentNode.removeChild(document.getElementById('mutescreen'))");
    notif.appendChild(close_but);
    var m = document.createTextNode(message);
    notif.appendChild(m);
    container.appendChild(notif);
    matrices.appendChild(container);
}

function toMatrix(input) {
    var output = new Array();
    if (typeof (input) === "object") {
        return input;
    }
    else if (isNaN(input * 1)) {
        var txt = document.getElementById(input).value;
        if (isNaN(txt * 1)) {
            txt = txt.split('\n');
            for (var x in txt) {
                blankRemover(txt);
                output[x] = txt[x].split(' ');
            }
            for (var i in output) {
                for (var j in output[i]) {
                    blankRemover(output[i]);
                }
            }
        }
        else {
            output = txt;
        }
    }
    else {
        output = input;
    }
    return output;
}

function calculate() {
    var operation = toRPN(document.getElementById("operation").value);
    try {
        result = RPNCalculate(operation);
        console.log(result);
    }
    catch (e) {
        Notification(e);
    }
    finally {
        var container = document.getElementById("result_wrapper");
        if (document.getElementById("result") !== null) {
            container.removeChild(document.getElementById("result"));
        }
        if (typeof result === "number") {
            var div_result = document.createElement("div");
            div_result.setAttribute("id", "result");
            div_result.innerHTML = result;
            container.appendChild(div_result);
        } else {
            var table_result = document.createElement("table");
            table_result.setAttribute("id", "result");
            for (var i = 0; i < result.length; i++) {
                var table_row = document.createElement("tr");
                for (var j = 0; j < result[i].length; j++) {
                    var cell = document.createElement("td");
                    cell.setAttribute("class", "cell");
                    cell.innerHTML = result[i][j];
                    table_row.appendChild(cell);
                }
                table_result.appendChild(table_row);
            }
            container.appendChild(table_result);
        }
    }
}

function RPNCalculate(operation) {
    var stack = new Array();
    for (var i = 0; i < operation.length; i++) {
        var ch = operation.charAt(i);
        if (isOperand(ch)) {
            stack.push(ch);
        } else if (isOperator(ch)) {
            var temp = 0;
            var b = toMatrix(stack.pop());
            var a = toMatrix(stack.pop());
            switch (ch) {
                case '+':
                case '-':
                    temp = addition(a, b, ch);
                    break;
                case '*':
                    temp = multiplication(a, b);
                    break;
            }
            stack.push(temp);
        }
        else if (isCommand(ch)) {
            var temp = 0;
            var a = toMatrix(stack.pop());
            switch (ch) {
                case 't':
                    temp = transpose(a);
                    break;
                case 'd':
                    temp = getDeterminant(a);
                    break;
                case 'r':
                    temp = rank(a);
                    break;
                case 'i':
                    temp = inverse(a);
                    break;
            }
            stack.push(temp);
        }
        else {
            throw new Error("Operasi invalid");
        }
    }
    return stack.pop();
}