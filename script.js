
const selects = [document.querySelector('#select1'), document.querySelector('#select2'), document.querySelector('#select3')];
selects.forEach(select => {
    for (let i = 1; i <= 9; i++) {
        let opt = document.createElement('option');
        opt.value = i;
        opt.innerHTML = i;
        select.appendChild(opt);
    }
});


const imagen = document.querySelector('#imagen-clic');
imagen.addEventListener('click', () => {

    if (imagen.style.border === "2px solid red") {
        imagen.style.border = "2px solid transparent";
    } else {
        imagen.style.border = "2px solid red";
    }
});


function verificarStickers() {
    const s1 = Number(document.querySelector('#input1').value);
    const s2 = Number(document.querySelector('#input2').value);
    const s3 = Number(document.querySelector('#input3').value);
    
    const suma = s1 + s2 + s3;
    const p = document.querySelector('#mensaje-stickers');

    if (suma <= 10) {
        p.innerHTML = "Llevas " + suma + " stickers";
        p.style.color = "green";
    } else {
        p.innerHTML = "Llevas demasiados stickers";
        p.style.color = "red";
    }
}

function validarPassword() {
    const pass = document.querySelector('#select1').value + 
                 document.querySelector('#select2').value + 
                 document.querySelector('#select3').value;
    
    const p = document.querySelector('#mensaje-password');

    if (pass === "911") {
        p.innerHTML = "password 1 correcto";
    } else if (pass === "714") {
        p.innerHTML = "password 2 es correcto";
    } else {
        p.innerHTML = "password incorrecto";
    }
}