let xp = 7733
let nome = "zequinha"
const hero = "O Herói de nome "
let nivel =  " está no nível de "


if (xp >=0 && xp <=1000 ){
   nivel ="Ferro"

}else if (xp >= 1001 && xp <= 2000){
    nivel = " Bronze"

}else if (xp >= 2001 && xp <= 5000){
   nivel = " Prata"

} else if ( xp >= 5001 && xp <= 7000){
   nivel = " Ouro"

}else if ( xp >= 7001 && xp <= 8000){
      nivel = " platina"

}else if ( xp >= 8001 && xp <= 9000){
     nivel = " Acendente"

}else if ( xp >= 9001 && xp <=10000){
     nivel = " Imortal"

}else if (xp >= 10001){
         nivel = " Radiante"
}

console.log(hero + nome + "esta na patente" + nivel)
