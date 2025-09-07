const http = require("http")

const server = http.createServer((req,res) => {
    res.statusCode =200;
    res.setHeader("Content-Type","Text/html");
    res.end('<p> Medun has learnt the node.js </p>');
});


server.listen(3000,() =>{ 
    console.log("server running............... http://localhost:3000")
})