//criar numero 1 a 100 
let numero = Math.floor(Math.random() * 100) + 1;
//lifes
let lifes = 15 ;

function chutar(){
        if(lifes<= 0){
        document.getElementById("dicas").innerText = "GameOver,seu numero era " + numero //caso acabe as lifes
        return;
    }
    let palpite =Number(document.getElementById("adivinhe").value);

    if(document.getElementById("adivinhe").value === ""){
    alert("Digite um número antes de chutar!");
    return;
}
    if (palpite == numero)
       document.getElementById("dicas").innerText = "Parábens,você acertou o numero"+" 🎉🎉"; // se acertar 

    else if (palpite<numero){
        lifes--
        document.getElementById("life").innerText = "Você ainda possui " + lifes +" vidas";
        document.getElementById("dicas").innerText = "Tente um numero maior" // se numero <menor
    }

    else if(palpite>numero){
        lifes--
        document.getElementById("life").innerText = "Você ainda possui " + lifes +" vidas"; // se numero > maior
        document.getElementById("dicas").innerText = "Tente um numero menor"
    }
    document.getElementById("adivinhe").value = ""; // limpar input

}
//1-gerar numero aleatorio de 1-100
//2-definir "lifes" como numero de tentativas= 15
//3-guardar o numero de tentativas e ir tirando -1 conforme o jogador erra

//4-ao clicar no botao (chutar) deve:
//4-1=pegar a resposta colocada no input
//4-2=ver se o valor inserido é menor q 1 ou maior que 100
//4-3=comparar com o numero aleatorio gerado
//4-4 if=numero inserido= numero aleatorio=>(Parabéns você acertou)
//4-5 elfi numero inserido< numero aleatorio => (Tente chutar um numero maior)
//4-6 elfi numero inserido>numero aleatorio => (Tente chutar um numero menor)

//5-contador de tentativas 
//6-se o jogador perder as 15 vidas perde o jogo
