// Elaborar um programa para uma loja, o qual leia o preço de um produto e
// informe as opções de pagamento da loja. Calcule e informe o valor para
// pagamento à vista com 10% de desconto e o valor em 3x

let precoProduto = Number(prompt("Digite o preço do produto: "))
let valorAvista = precoProduto * 0.9
let parcela = precoProduto/3

alert ("Preço: R$" + precoProduto + "  À vista: R$" + valorAvista + "  ou 3x de R$"+ parcela)