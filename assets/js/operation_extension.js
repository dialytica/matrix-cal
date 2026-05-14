/* 
 * Operation Extension for matrix_cal.js
 */

function toRPN(input) {
    var stack = new Array();
    var output = "";
    for (var i = 0; i < input.length; i++) {
        var ch = input.charAt(i);
        var commandFlag = false;
        if (isOperand(ch)) {
            output += ch;
        } else if (ch === '(') {
            stack.push(ch);
            if (isCommand(input.charAt(i - 1))) {
                stack.push(input.charAt(i - 1));
                commandFlag = true;
            }
        } else if (ch === ')') {
            var temp = stack.pop();
            console.log(temp);
            while (temp !== '(') {
                output += temp;
                console.log(stack);
                temp = stack.pop();
            }
            if (commandFlag) {
                output += stack.pop();
                console.log(stack);
            }
        } else if (isOperator(ch)) {
            if (stack == "") {
                stack.push(ch);
                console.log(stack);
                continue;
            }

            var temp = stack[stack.length - 1];
            while (isLowerPriority(temp, ch) && stack != "") {
                console.log(stack);
                output += stack.pop();
                if (stack == "") {
                    break;
                }
                var temp = stack[stack.length - 1];
            }
            stack.push(ch);
        }
    }
    while (stack != "") {
        output += stack.pop();
        console.log(stack[stack.length - 1]);
    }
    return output;
}

function isOperand(ch) {
    if (((ch >= 'A') && (ch <= 'Z')) || ((ch >= '0') && (ch <= '9'))) {
        return true;
    }
    return false;
}

function isOperator(ch) {
    if ((ch === '(') || (ch === ')') || (ch === '*') || (ch === '+') || (ch === '-')) {
        return true;
    }
    return false;
}

function isLowerPriority(tos, ch) {
    if (((tos === '*')) && ((ch === '*') || (ch === '+') || (ch === '-'))) {
        return true;
    }
    if (((tos === '+') || (tos === '-')) && ((ch === '+') || (ch === '-'))) {
        return true;
    }
    return false;
}

function isCommand(ch) {
    if ((ch === 't') || (ch === 'r') || (ch === 'i') || (ch === 'd')) {
        return true;
    }
    return false;
}

function blankRemover(array) {
    while (array.indexOf("") !== -1) {
        array.splice(array.indexOf(""), 1);
    }
    return array;
}