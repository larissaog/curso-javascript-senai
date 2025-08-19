//verificar se vota ou nao 

let idade= 18

if (idade>=18){
    console.log("voce é maior de idade, então seu voto é obrigatorio")
}

else if(idade <16){
    console.log("voce nao tem idade para votar")
}

else if(idade== 16 || 17){
    console.log(`voce tem: ${idade} anos, então seu voto é opcional `)
}