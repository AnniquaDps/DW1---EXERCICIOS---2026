function Calcular(){
    const nome = document.getElementById("inputNome").value;
    const RA = parseInt(document.getElementById("inputRA").value);
    const B1 = parseFloat(document.getElementById("inputB1").value);
    const B2 = parseFloat(document.getElementById("inputB2").value);
    const B3 = parseFloat(document.getElementById("inputB3").value);
    const B4 = parseFloat(document.getElementById("inputB4").value);
    const NE = parseInt(document.getElementById("inputNE").value);
    const E = parseFloat(document.getElementById("inputE").value);


    if(B1 < 0 ){
        alert("Para de ser burro meu!! Não existe nota negativa");
        return;
    } 
    if(B2 < 0 ){
        alert("Para de ser burro meu!! Não existe nota negativa");
        return;
    }
    if(B3 < 0 ){
        alert("Para de ser burro meu!! Não existe nota negativa");
        return;
    }
    if(B4 < 0 ){
        alert("Para de ser burro meu!! Não existe nota negativa");
        return;
    } 
    if(E < 0 ){
        alert("Para de ser burro meu!! Não existe nota negativa");
        return;
    }
    if(NE === 0 || NE < 0 ){
        alert("Para de ser burro meu!! Não existe quantidade de exercício zero");
        return;
    }    


    let ME = E/NE
    let MA = (B1 + B2 * 2 + B3 * 3 + B4 * 4 + ME)/11
    let conceito = ""
    if(MA >= 9){
        conceito = "A"
    } else if( MA >= 7.5){
        conceito = "B"
    } else if (MA >= 6){
        conceito = "C"
    } else if (MA >= 4){
        conceito = "D"
    } else if (MA < 4){
        conceito = "E"
    }

    let resultado = ""
    if(conceito === "A" || conceito === "B" || conceito === "C"){
        resultado = "APROVADO!"
    } else if(conceito === "D" || conceito === "E"){
        resultado = "REPROVADO!"
    }
    let resposta = RA +  " - " + nome + " - Sua respectiva média de exercícios é: " + ME + " - Sua respectiva média de aproveitamento é: " + MA + "Seu respectivo conceito é: " + conceito + " - " + resultado

    document.getElementById("resposta").innerHTML = resposta
}


        
