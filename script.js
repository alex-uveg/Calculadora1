let pantalla = document.getElementById('pantalla');
let operacionActual = '0';
let operador = '';
let valorAnterior = '';

function actualizarPantalla() {
    pantalla.textContent = operacionActual;
}

function agregarNumero(numero) {
    if (operacionActual === '0' || operacionActual === 'Error') {
        operacionActual = numero;
    } else {
        operacionActual += numero;
    }
    actualizarPantalla();
}

function agregarDecimal() {
    if (!operacionActual.includes('.')) {
        operacionActual += '.';
        actualizarPantalla();
    }
}

function agregarOperador(op) {
    if (operacionActual !== 'Error') {
        if (operador !== '') {
            calcular();
        }
        valorAnterior = operacionActual;
        operador = op;
        operacionActual = '0';
    }
}

function calcular() {
    if (operador === '' || valorAnterior === '' || operacionActual === 'Error') {
        return;
    }

    let resultado;
    const num1 = parseFloat(valorAnterior);
    const num2 = parseFloat(operacionActual);

    switch (operador) {
        case '+':
            resultado = num1 + num2;
            break;
        case '-':
            resultado = num1 - num2;
            break;
        case '*':
            resultado = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                resultado = 'Error';
            } else {
                resultado = num1 / num2;
            }
            break;
        default:
            return;
    }

    operacionActual = resultado.toString();
    operador = '';
    valorAnterior = '';
    actualizarPantalla();
}

function limpiar() {
    operacionActual = '0';
    operador = '';
    valorAnterior = '';
    actualizarPantalla();
}

// Soporte para teclado
document.addEventListener('keydown', function(event) {
    const tecla = event.key;
    
    if (tecla >= '0' && tecla <= '9') {
        agregarNumero(tecla);
    } else if (tecla === '.') {
        agregarDecimal();
    } else if (tecla === '+' || tecla === '-' || tecla === '*' || tecla === '/') {
        agregarOperador(tecla);
    } else if (tecla === 'Enter' || tecla === '=') {
        event.preventDefault();
        calcular();
    } else if (tecla === 'Escape' || tecla === 'c' || tecla === 'C') {
        limpiar();
    } else if (tecla === 'Backspace') {
        if (operacionActual.length > 1) {
            operacionActual = operacionActual.slice(0, -1);
        } else {
            operacionActual = '0';
        }
        actualizarPantalla();
    }
});