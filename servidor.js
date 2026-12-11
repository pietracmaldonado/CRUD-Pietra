const express = require('express')
const porta = 3000
const servidor = express()

servidor.use(express.json())


let array_gymlook =  [
    {
        
        "descrição":"Top esportivo",
        "categoria":"Top",
        "cor":"Preto",
        "material":"Poliamida e elastano",
        "preco":"159,90",
        "marca":"Adidas",
        "tamanhos disponiveis":"P, M, G, GG",
        "estoque": 29

    }
]

servidor.post('/cadastrar_produto',(req,res)=>{
    const produto = req.body

    const (descricao,categoria,cor, material,preco,marca,tamanhos,estoque) = req.body



    array_gymlook.push(produto)
    res.json("PRODUTO ADICIONADO!")
})

servidor.delete("/deletar_produto",(req,res)=>{
    const deletar = req.body.apagar
    array_gymlook.splice(deletar,1)
    res.send("PRODUTO APAGADO!")
})



servidor.listen(porta,()=>{
    console.log("Servidor rodando!")
})

servidor.get("/ver_catalogo",(req,res)=>{
    res.send(array_gymlook)
})
