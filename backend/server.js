const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const Jogos = [
    {
        id: 1,
        nome: "GTA VI",
        categoria: "Ação",
        preco: 449.90,
    },
    {
        id: 2,
        nome: "Genshin Impact",
        categoria: "Aventura",
        preco: 0.00,
    },
    {
        id: 3,
        nome: "Project Sekai",
        categoria: "Ritmo",
        preco: 0.00,
    }
]

app.get("/", (req, res) => {
    res.send("Minha primeira API!");
});

app.get("/jogos", (req, res) => {
    res.json(Jogos);
})

app.listen(3000, () => {
    console.log("Servidor iniciado!");
});