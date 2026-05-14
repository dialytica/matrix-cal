/* 
 * Matrix Calculation Engine for matrix_cal.js
 * 
 */
function addition(a, b, operator) {
    var matrix_r = new Array();
    if (typeof a !== 'object' && typeof b !== 'object') {
        matrix_r = scalAdd(a, b, operator);
    }
    else {
        var valid = false;
        if (a.length === b.length) {
            valid = true;
            for (var i = 0; i < a.length; i++) {
                if (a[i].length !== b[i].length) {
                    valid = false;
                    break;
                }
            }
        }
        if (valid) {
            for (var i in a) {
                var temp = new Array();
                for (var j in a[i]) {
                    temp.push(scalAdd(a[i][j], b[i][j], operator));
                }
                matrix_r.push(temp);
            }
        }
        else
            throw new Error('Dimensi array tidak valid untuk operasi ini');
    }
    return matrix_r;
}

function scalAdd(a, b, op) {
    switch (op) {
        case '+':
            return a * 1 + b * 1;
        case '-':
            return a - b;
        default:
            return a + b;
    }
}

function multiplication(a, b) {
    var result = 0;
    if (typeof a !== 'object' && typeof b !== 'object') {
        result = a * b;
    }
    else if (typeof a !== 'object') {
        result = multiply(a, b, true);
    }
    else {
        if (a[0].length === b.length) {
            result = multiply(a, b, false);
        }
        else
            throw new Error('Dimensi array tidak valid untuk operasi perkalian');
    }
    return result;
}

function multiply(a, b, aIsScalar) {
    var result = new Array();
    var max_row = a.length;
    if (aIsScalar) {
        max_row = b.length;
    }
    for (var i = 0; i < max_row; i++) {
        var tempRow = new Array();
        for (var j = 0; j < b[0].length; j++) {
            if (aIsScalar) {
                tempRow.push(a * b[i][j]);
            } else {
                var temp = 0;
                for (var k = 0; k < a[0].length; k++) {
                    temp += a[i][k] * b[k][j] * 10;
                }
                tempRow.push(temp / 10);
            }
        }
        result.push(tempRow);
    }
    return result;
}

function getDeterminant(matrix) {
    if (matrix.length !== matrix[0].length) {
        throw new Error("Dimensi matrix tidak valid untuk Determinant");
    }
    else
        return determinant(matrix);
}

function determinant(matrix) {
    if (matrix.length === 1) {
        return matrix[0][0];
    }
    else if (matrix.length === 2) {
        return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    }
    else if (matrix.length > 2 && matrix.length === matrix[0].length) {
        var temp = new Array();
        for (var i = 0; i < matrix.length; i++) {
            temp.push(determinant(submatrix(0, i, matrix)));
        }
        var result = 0;
        for (var i = 0; i < temp.length; i++) {
            result += temp[i] * 10 * (Math.pow(-1, i)) * matrix[0][i];
        }
        return result / 10;
    }
    else {
        return 0;
    }
}

function transpose(matrix) {
    var temp = new Array(matrix[0].length);
    for (var i in matrix[0]) {
        var tempc = new Array(matrix.length);
        for (var j in matrix) {
            tempc[j] = matrix[j][i];
        }
        temp[i] = tempc;
    }
    return temp;
}

function submatrix(row, col, matrix) {
    var sub = new Array();
    for (var i = 0; i < matrix.length; i++) {
        var temp = new Array();
        for (var j = 0; j < matrix[i].length; j++) {
            if (j !== col) {
                temp.push(matrix[i][j]);
            }
        }
        if (i !== row) {
            sub.push(temp);
        }
    }
    return sub;
}

function inverse(input) {
    var matrix = input;
    var kofaktor = new Array();
    for (var i = 0; i < matrix.length; i++) {
        var temp = 0;
        var row = new Array();
        for (var j = 0; j < matrix[i].length; j++) {
            temp = determinant(submatrix(i, j, matrix));
            row.push(temp * (Math.pow(-1, j + i)));
        }
        kofaktor.push(row);
    }
    return multiplication(1 / (determinant(matrix)), transpose(kofaktor));
}

function rank(matrix) {
    var det = determinant(matrix);
    if (det !== 0) {
        return matrix.length;
    } else {
        var diff = matrix.length - matrix[0].length;
        if (diff > 0) {
            for (var i = 0; i < matrix.length; i++) {
                return rank(submatrix(i, -1, matrix));
            }
        }
        else if (diff < 0) {
            for (var i = 0; i < matrix.length; i++) {
                return rank(submatrix(-1, -i, matrix));
            }
        }
        else {
            for (i = 0; i < matrix.length; i++) {
                for (var j = 0; j < matrix[j].length; j++) {
                    return rank(submatrix(i, j, matrix));
                }
            }
        }
    }
}