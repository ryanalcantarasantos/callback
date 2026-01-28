//Comentario em linha
/*
    Comentario
        em
    bloco
*/

//Permite exibir um conteudo no terminal
console.log("Testando o JS")  

//Permite a criação de uma variavel
var nome = "Marcel"

console.log(nome)
//Concatenação de dados
console.log('O nome do usuario é: ' + nome)
console.log(`O nome do usuario é: ${nome}`)

//Import da biblioteca do readline (entrada de dados via terminal)
var readline = require('readline')

//Cria um objeto especialista em entrada de dados pelo terminal
var entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//Permite a entrada de dados do nome do usuario
//question utiliza uma função de callback para devolver o valor digitado
//callback é uma função particular de um metodo, que é chamada para
// encaminhar um conteudo para o desenvolvedor, esse conteudo vem atraves
// da variavel no argumento "nomeUsuario"
entradaDeDados.question('Digite seu nome: ', function(nomeUsuario){
    console.log('O nome digitado foi: ' + nomeUsuario)

    entradaDeDados.question('Digite seu Email:', function(emailUsuario){
        console.log(`O email do usuario ${nomeUsuario} é ${emailUsuario}`)
    })
})

