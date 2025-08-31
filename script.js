<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pedra, Papel ou Tesoura</title>
</head>

<body>

    <script>

        const opcoes = ["pedra", "papel", "tesoura"];
        const escolhaUsuario = prompt("pedra, papel ou tesoura?").toLowerCase();
        const pc = opcoes[Math.floor(Math.random() * 3)];
        console.log("computador:", pc);

        if (escolhaUsuario === pc) console.log("Esmpate!");
       
        else if (
            (escolhaUsuario === "pedra" && pc === "tesoura") ||
            (escolhaUsuario === "papel" && pc === "pedra") ||
            (escolhaUsuario === "tesoura" && pc === "papel")
        ) console.log("Você ganhou!");
        
        else console.log("Você perdeu!");


    </script>


</body>

</html>
