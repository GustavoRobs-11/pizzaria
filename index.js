// Importação das Libs:
const express = require('express');
const fs = require('fs');
const path = require('path');

// Importação da Configuração (variables.env):
require('dotenv').config({path:'variables.env'});

// Cria End-Point (rota): 
const router = express();
 
// Cria a rota "/":
router.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
        if(err){ 
            res.status(500).send("500 - Erro Interno do Servidor ");
        }else{
            res.status(200).type('text/html').send(data);
        }
    });  
    
});

//cria a rota para cardapio:

router.get('/cardapio', (req, res) => {
    let nome = req.query.nome;
    let hamburguer = req.query.hamburguer;

    fs.readFile(path.join(__dirname, 'template', 'cardapio.html'), 'utf8', (err, data) => {
        if(err){
            res.status(500).send("500 - Erro Interno do Servidor");
        } else {
            data = data.replace(`{nome}`, nome);
            data = data.replace(`{hamburguer}`, hamburguer);
            res.send(data);
        }
    })
})

//cria a rota para pedido:

router.get('/pedido', (req, res) => {
    let nome = req.query.nome;
    let hamburguer = req.query.hamburguer;

    fs.readFile(path.join(__dirname, 'template', 'pedido.html'), 'utf8', (err, data) => {
        if(err){
            res.status(500).send("500 - Erro Interno do Servidor");
        } else {
            data = data.replace(`{nome}`, nome);
            data = data.replace(`{hamburguer}`, hamburguer);
            res.send(data);
        }
    })
})


// Exportação
module.exports = router;