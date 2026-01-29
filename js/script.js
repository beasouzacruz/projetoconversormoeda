function converter() {
    let valorReais = Number(prompt("Digite o valor em Reais (R$):"));
    let cotacao = Number(prompt("Digite a cotação do Dólar:"));

    let valorDolar = valorReais / cotacao;

    document.getElementById("resultado").innerText =
        "Valor em Dólar: US$ " + valorDolar;
}
