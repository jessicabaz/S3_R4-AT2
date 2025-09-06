const express = require("express");
const app = express();
const PORT = 8081;

// SEMPRE A ULTIMA LINHA E OBRIGATORIA LINHA DO CODIGO
app.listen(PORT,()=>{
    console.log(`Servidor pedidos rodando em http://localhot:${PORT}`);    
});