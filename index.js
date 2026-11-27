const prompt = require("prompt-sync")()

let nome = prompt("Qual o seu nome? ")

let vida = 100
let ataque = 20
let moedas = 0
let pocoes = 2

let itens = ["Espada", "Escudo", "Pocao"]

console.log("Ola " + nome + "! Bem-vindo a aventura!")

// Escolhendo a classe
let classe = prompt("Escolha sua classe: 1 - Guerreiro, 2 - Mago, 3 - Arqueiro: ")

switch (classe) {
    case "1":
        console.log("Voce escolheu Guerreiro!")
        vida = 150
        ataque = 25
        break

    case "2":
        console.log("Voce escolheu Mago!")
        vida = 100
        ataque = 35
        break

    case "3":
        console.log("Voce escolheu Arqueiro!")
        vida = 120
        ataque = 30
        break

    default:
        console.log("Classe invalida! Voce sera um aventureiro.")
}

// Mostrar itens
console.log("Seus itens:")

for (let i = 0; i < itens.length; i++) {
    console.log(itens[i])
}

// Funcao de ataque
function atacar() {
    monstro = monstro - ataque

    console.log("Voce atacou o monstro!")

    if (monstro > 0) {
        vida = vida - 20
        console.log("O monstro atacou voce!")
    }
}

// Funcao de cura
function curar() {
    if (pocoes > 0) {
        vida = vida + 30
        pocoes = pocoes - 1

        console.log("Voce usou uma pocao!")
    } else {
        console.log("Voce nao tem mais pocoes!")
    }
}

// Funcao de status
function mostrarStatus() {
    console.log("Nome: " + nome)
    console.log("Vida: " + vida)
    console.log("Ataque: " + ataque)
    console.log("Moedas: " + moedas)
    console.log("Pocoes: " + pocoes)
}

// Primeira batalha
let monstro = 80
let continuar = "sim"

console.log("Um monstro apareceu!")

while (vida > 0 && monstro > 0 && continuar == "sim") {

    console.log("1 - Atacar")
    console.log("2 - Ver status")
    console.log("3 - Usar pocao")
    console.log("4 - Fugir")

    let escolha = prompt("O que deseja fazer? ")

    if (escolha == "1") {
        atacar()

    } else if (escolha == "2") {
        mostrarStatus()

    } else if (escolha == "3") {
        curar()

    } else if (escolha == "4") {
        continuar = "nao"
        console.log("Voce fugiu da batalha!")

    } else {
        console.log("Opcao invalida!")
    }
}

// Recompensa
if (monstro <= 0) {
    console.log("Parabens! Voce derrotou o monstro!")
    moedas = moedas + 50
    console.log("Voce ganhou 50 moedas!")
}

// Segunda batalha
if (vida > 0 && monstro <= 0) {

    console.log("Outro monstro apareceu!")

    monstro = 100

    while (vida > 0 && monstro > 0) {

        console.log("1 - Atacar")
        console.log("2 - Ver status")
        console.log("3 - Usar pocao")

        let escolha = prompt("Escolha uma opcao: ")

        if (escolha == "1") {
            atacar()

        } else if (escolha == "2") {
            mostrarStatus()

        } else if (escolha == "3") {
            curar()

        } else {
            console.log("Opcao invalida!")
        }
    }

    if (monstro <= 0) {
        console.log("Voce derrotou o segundo monstro!")
        moedas = moedas + 100
    }
}

// Ver os itens
let resposta

do {
    resposta = prompt("Deseja ver seus itens? sim ou nao: ")

    if (resposta == "sim") {

        for (let i = 0; i < itens.length; i++) {
            console.log(itens[i])
        }

    } else if (resposta == "nao") {
        console.log("Tudo bem!")

    } else {
        console.log("Digite sim ou nao!")
    }

} while (resposta != "sim" && resposta != "nao")

// Resultado final
console.log("FIM DA AVENTURA!")
console.log("Jogador: " + nome)
console.log("Vida final: " + vida)
console.log("Moedas: " + moedas)
console.log("Pocoes restantes: " + pocoes)

if (vida > 0) {
    console.log("Voce conseguiu sobreviver!")
} else {
    console.log("Voce foi derrotado!")
}