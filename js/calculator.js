const display = document.getElementById("display");
const cleaner = document.getElementById('cleaner');
const displayMath = document.getElementById('displayMath');
let result;
let digits = '';
let number = '';

function clearDisplay() {
    
    if(cleaner.innerHTML == 'C'){
        display.value = "";
        digits = '';
    } else {
        display.value = display.value.slice(0, -1);
        digits = digits.slice(0, -1);
    }
    
    if(display.value == ''){
        cleaner.innerHTML = 'C';
    } else {
        cleaner.innerHTML = '<span class="backspaceImg material-symbols-outlined">backspace</span>';
    }
    displayMath.value = '';
    
}

function getValue(value) {
    const operators = ['+', '-', '*', '/'];

    if (operators.includes(value) && operators.includes(digits[digits.length - 1])) {
        digits = digits.slice(0, -1) + value;
        display.value = display.value.slice(0, -1) + (value === '*' ? 'x' : value === '/' ? '÷' : value);
        return;
    }

    if (display.value === '' && (value === '*' || value === '/' || value === '%' || value === '.')) return;

    const displayMap = {
        '*': 'x',
        '.': ',',
        '/': '÷',
    };
    

    if (digits === result && display.value != '' && typeof value === 'number') {
        display.value = value;
        digits = value.toString();
    } else {
        digits += value;
        display.value += displayMap[value] || value;
    }

    if (display.value === 'Erro') {
        display.value = '';
        display.value = displayMap[value] || value;
    }

    displayMath.value = '';
    cleaner.innerHTML = '<span class="backspaceImg material-symbols-outlined">backspace</span>';
}

function historyLink(operation){
    display.value = operation;
    digits = operation.replace(',','.').replace('x','*').replace('%','/100');

    const section = document.querySelector(".historySection");
    section.classList.toggle("visibleHistory");
}

function lastOperation(){
    display.value = displayMath.value;
    digits = displayMath.value;
    displayMath.value = '';
}

function invertValue() {
    let expr = display.value;

    const match = expr.match(/(\(-?\d+[,\d]*\)|-?\d+[,\d]*)$/);
    if (!match) return;

    const lastNumber = match[0];

    const alreadyInverted = /^\(-/.test(lastNumber);

    let cleanNumber;
    if (alreadyInverted) {
        cleanNumber = lastNumber.replace(/[()]/g, '').replace('-', '');
    } else {
        cleanNumber = lastNumber.replace(/[()]/g, '');
    }

    const numeric = cleanNumber.replace(',', '.');

    const inverted = alreadyInverted ? numeric : '-' + numeric;

    const formatted = `(${inverted.replace('.', ',')})`;

    display.value = expr.slice(0, -lastNumber.length) + formatted;
    digits = digits.slice(0, -lastNumber.length) + formatted;
    number = formatted;
}

function resultOperation(){
    try{
        if(digits.length <= 1){
            display.value = ''
            digits = ''
        } else {
            result = math.evaluate(digits.replace('%','/100'));

            saveHistory(display.value, result);

            displayMath.value = display.value;
            display.value = formatNumberForDisplay(result.toString().replace('.', ','));
            digits = result;
        }

    } catch (e){
        display.value = 'Erro';
    }
    cleaner.innerHTML = 'C';
}

function formatNumberForDisplay(numberStr) {
    let parts = numberStr.replace(/\./g, '').split(',');

    let intPart = parts[0];
    let decimalPart = parts[1] || '';

    intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    return decimalPart ? intPart + ',' + decimalPart : intPart;
}