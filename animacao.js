//'use strict';

/*const display = document.getElementById('display');;
const numeros = document.querySelectorAll('[id*=tecla]');
const operadores = document.querySelectorAll('[id*=operador]');
let novoNumero = true;
let operador;
let  numeroAnterior;*/

/*const operacaoPendente = () => operador !== undefined/


const calcular = ()=> {
    if(operacaoPendente()){
        const numeroActual = parseFloat(display.textContent);
        novoNumero = true;
        const resultado = eval('${numeroanterior}${operador}${numeroActual}')
        atualizarDisplay(resultado);

        if(operador === '+'){
            atualizarDisplay(numeroAnterior + numeroActual)
        }else if(operador === '-'){
            atualizarDisplay(numeroAnterior-numeroActual)
        }else if(operador === '*'){
            atualizarDisplay(numeroAnterior*numeroActual)
        }else if(operador === '/'){
            atualizarDisplay(numeroAnterior/numeroActual)
        }   
       
        
    }
}



const atualizarDisplay= (texto) =>{
    if(novoNumero){
    display.textContent = texto;
    novoNumero = false;
    }else{
        display.textContent += texto;

    }
}

const inserirNumero  = (evento)=> atualizarDisplay(evento.target.textContent);


numeros.forEach(numero => numero.addEventListener('click',inserirNumero)
);

const selecionarOperador = (evento) =>{
    if(!novoNumero){
        calcular();
     novoNumero = true;
     operador = evento.target.textContent;
     numeroAnterior = parseFloat(display.textContent);
     console.log (operador);
    }
}
operadores.forEach(operador =>operador.addEventListener('click',selecionarOperador) );*/


'use strict';

const display = document.getElementById('display');
const numeros = document.querySelectorAll('[id*=tecla]');
const operadores = document.querySelectorAll('[id*=operador]');

let novoNumero = true;
let operador;
let numeroAnterior;

const operacaoPendente = () => operador !== undefined;

const calcular = () => {
    if (operacaoPendente()) {
        const numeroActual = parseFloat(display.textContent);
        novoNumero = true;
        let resultado;

        // Fazemos o cálculo baseado no operador guardado
        if (operador === '+') {
            resultado = numeroAnterior + numeroActual;
        } else if (operador === '-') {
            resultado = numeroAnterior - numeroActual;
        } else if (operador === '*') {
            resultado = numeroAnterior * numeroActual;
        } else if (operador === '/') {
            resultado = numeroAnterior / numeroActual;
        }

        // Atualiza o display apenas uma vez com o resultado final
        if (resultado !== undefined) {
            atualizarDisplay(resultado);
        }
    }
}

const atualizarDisplay = (texto) => {
    if (novoNumero) {
        display.textContent = texto; // Corrigido: Substitui o texto em vez de acumular
        novoNumero = false;
    } else {
        display.textContent += texto; // Continua a acumular os dígitos do mesmo número
    }
}

const inserirNumero = (evento) => atualizarDisplay(evento.target.textContent);

numeros.forEach(numero => numero.addEventListener('click', inserirNumero));

const selecionarOperador = (evento) => {
    if (!novoNumero) {
        calcular();
        novoNumero = true;
        operador = evento.target.textContent;
        numeroAnterior = parseFloat(display.textContent);
        console.log(operador);
    }
}

operadores.forEach(operador => operador.addEventListener('click', selecionarOperador));

const ativarIgual = () => {
    calcular();
    operador = undefined;
}
document.getElementById('igual').addEventListener('click', ativarIgual);

const limparDisplay = () => display.textContent ='';
document.getElementById('limparDisplay').addEventListener('click', limparDisplay);


const limparCalculo= () =>{
    limparDisplay();
    operador= undefined;
    novoNumero= true;
    numeroAnterior=undefined;

}
document.getElementById('limparCalculo').addEventListener('click', limparCalculo);


const removerUltimoNumero =()=> display.textContent = display.textContent.slice(0, -1);
document.getElementById('backspace').addEventListener('click',removerUltimoNumero)


const inverterSinal= () => atualizarDisplay(parseFloat(display.textContent) * -1);
document.getElementById('inverter').addEventListener('click', inverterSinal);