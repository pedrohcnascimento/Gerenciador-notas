const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Rota para obter as notas
app.get("/notas", (req, res) => {
    fs.readFile("notas.json", (err, data) => {
        if (err) {
            res.status(500).json({ error: "Erro ao ler o arquivo" });
        } else {
            res.json(JSON.parse(data));
        }
    });
});

// Rota para adicionar uma nova nota
app.post("/notas", (req, res) => {
    fs.readFile("notas.json", (err, data) => {
        if (err) {
            res.status(500).json({ error: "Erro ao ler o arquivo" });
        } else {
            let notas = JSON.parse(data);
            
            const novaNota = {
                id: notas.length + 1,
                texto: req.body.texto,
                data: new Date().toLocaleString()
            };

            notas.push(novaNota);

            fs.writeFile("notas.json", JSON.stringify(notas, null, 2), err => {
                if (err) {
                    res.status(500).json({ error: "Erro ao salvar" });
                } else {
                    res.status(201).json(novaNota);
                }
            });
        }
    });
});

// Rota para excluir uma nota
app.delete("/notas/:id", (req, res) => {
    fs.readFile("notas.json", (err, data) => {
        if (err) {
            res.status(500).json({ error: "Erro ao ler o arquivo" });
        } else {
            let notas = JSON.parse(data);
            const novaLista = notas.filter(nota => nota.id !== parseInt(req.params.id));

            fs.writeFile("notas.json", JSON.stringify(novaLista, null, 2), err => {
                if (err) {
                    res.status(500).json({ error: "Erro ao salvar" });
                } else {
                    res.json({ message: "Nota removida com sucesso!" });
                }
            });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});