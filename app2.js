const express = require("express");
const app = express();
const PORT = 8081;

let media = 0;

app.use(express.json());

app.post("/notas", (req, res) => {
    try {
        const { nome, notas } = req.body;

        if (!nome || !notas) {
            return res.status(400).json({message: "Informe as informaçoes necessarias"});
        }
        for (let i = 0; i < notas.length; i++) {
            
            if (notas[i] < 0 || notas[i] > 10 || isNaN(notas[i])) {
                return res.status(400).json({message: "Adicione valores validos"});
            }
            
        }

        const soma = notas.reduce((valorAcumulado, notaAtual) => {
            return valorAcumulado + notaAtual});

        media = soma / notas.length;

        if (media > 7) {
            res.status(201).json( {nome, media, message: "APROVADO"});
        }

        res.status(201).json( {nome, media, message: "REPROVADO"});

    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})