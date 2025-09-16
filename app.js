const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 8081;


app.use(express.json());

app.post("/usuarios", (req, res) => {
    try {
        const { nome, email, senha } = req.body;

        console.log(nome, email, senha)

        if (nome.length < 3 || !nome) {
            return res.status(400).json({ message: `Erro: Nome inválido` });
        }
        if (!email || !email.includes(`@`)) {

            return res.status(400).json({ message: `Erro: Email invalido,  ` });
        }
        if (senha.length < 4 || !senha) {
            return res.status(400).json({ message: `Erro: Senha inválida` });
        }

        
        let usuarios = [];
        let usuario = { nome, email, senha };
        
        if (!fs.existsSync("usuarios.json")) {
            usuarios.push(usuario);
            fs.writeFileSync("usuarios.json", JSON.stringify(usuarios, null, 2), "utf-8")
        } else {
            usuarios = JSON.parse(fs.readFileSync("usuarios.json"));
            usuarios.push(usuario);
            fs.writeFileSync("usuarios.json", JSON.stringify(usuarios, null, 2), "utf-8")
        }
        res.status(201).json({ message: `Registro realizado com sucesso!` });



    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})