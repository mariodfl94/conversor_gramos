let numero = document.getElementById('gramos').value;
let opcion = document.getElementById('unidad').value;

convertir.addEventListener('click', function() {
    if (opcion == 'kilogramos') {
        let resultado = numero / 1000;
        document.getElementById('resultado').innerText = `${numero} gramos son ${resultado} kilogramos.`;
        console.log(`${numero} gramos son ${resultado} kilogramos.`);
    }
    else if (opcion == 'hectogramos') {
    let resultado = numero / 100;
        document.getElementById('resultado').innerText = `${numero} gramos son ${resultado} hectogramos.`;
        console.log(`${numero} gramos son ${resultado} hectogramos.`);
    }
    else if (opcion == 'decagramos') {
        let resultado = numero / 10;
        document.getElementById('resultado').innerText = `${numero} gramos son ${resultado} decagramos.`;
        console.log(`${numero} gramos son ${resultado} decagramos.`);
    }else if (opcion == 'centigramos') {
        let resultado = numero * 100;
        document.getElementById('resultado').innerText = `${numero} gramos son ${resultado} miligramos.`;
        console.log(`${numero} gramos son ${resultado} centigramos.`);
    }
    else if (opcion == 'decigramos') {
        let resultado = numero * 10;
        document.getElementById('resultado').innerText = `${numero} gramos son ${resultado} decigramos.`;
        console.log(`${numero} gramos son ${resultado} decigramos.`);
    }
    else if (opcion == 'decigramos') {
        let resultado = numero * 10;
        document.getElementById('resultado').innerText = `${numero} gramos son ${resultado} centigramos.`;
        console.log(`${numero} gramos son ${resultado} decigramos.`);
    }
    else if (opcion == 'miligramos') {
        let resultado = numero * 1000;
        document.getElementById('resultado').innerText = `${numero} gramos son ${resultado} miligramos.`;
        console.log(`${numero} gramos son ${resultado} miligramos.`);
    }
    else {
        console.log('Unidad no válida');
    }
    });
