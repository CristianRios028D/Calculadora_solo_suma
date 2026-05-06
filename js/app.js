// selecciona los elementos que seran utilizados 
// para realizar el calculo



const inputV1 = document.getElementById('v1');
const inputV2 = document.getElementById('v2');
const boton = document.querySelector('button');
const parrafo = document.querySelector('p');


// Asignacion del evento click al boton
boton.addEventListener('click',   calcular );


//La funcion que se va a ejecutar 
//cuando se haga click en el boton


function calcular() {
    console.log('calculando....');
    const valor1 = inputV1.value;
    const valor2 = inputV2.value;

    const resultado = Number(valor1) + Number(valor2);

    parrafo.innerText = 'Resultado: ' + resultado;


}


