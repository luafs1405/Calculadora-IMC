//imc.js
const cacular = document.getElementById("Calcular");


function imc(){
    const nome = document.getElementById("Nome").value;
    const altura = document.getElementById("Altura").value;
    const peso = document.getElementById("Peso").value;
    const resultado =document.getElementById("resultado");

    if(nome !== "" && altura !== "" && peso !== ""){
        
        const valorIMC = (peso / (altura * altura)).toFixed(2);

        let classificacao = "";

        if(valorIMC < 18.5){
            classificacao = "abaixo do peso";
        }else if(valorIMC < 25){
            classificacao = "com peso ideal. Parabéns";
        }else if (valorIMC <30){
            classificacao = "levemente acima do peso";
        }else if (valorIMC < 35){
            classificacao = "com obesidade grau I, por favor procure ajuda médica"
        }else if (valorIMC < 40){
            classificacao = "com obesidade grau III, procure um médico para te ajudar a superar isso"
        }else {
            classificacao = "com obesidade grau III, PROCURE UM MÉDICO PRA ONTEM"
        }

        resultado.textContent = ` ${nome} seu IMC é ${valorIMC}, você está ${classificacao}.`;

    }else {
       resultado.textContent =  "Preencha todos os campos!"
    }

}

cacular.addEventListener("click", imc);