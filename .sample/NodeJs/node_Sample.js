const http = require("http");
const url =  require("url")

const server = http.createServer((req,res) => {
   const parsedUrl =url.parse(req.url,true);
   console.log(parsedUrl) 

   if (parsedUrl.pathname ==="/") {
   res.writeHead(200, {"content-type":"text/html"});
   res.write("<h1> he was completed mern stack program <h1>") 
   res.end();
   }
   
   else if(parsedUrl.pathname ==="/about") {
   res.writeHead(200, {"content-type":"text/html"});
   res.write("<h1> mern stack program <h1>") 
   res.end();
   }

   else if(parsedUrl.pathname ==="/contact") {
   res.writeHead(200, {"content-type":"text/html"});
   res.write("<h1> 8124089016 <h1>") 
   res.end();
   }
   
   else{
    
   res.writeHead(200, {"content-type":"text/html"});
   res.write("<h1> program is exit <h1>") 
   res.end();
   };

});

server.listen(3000,() => {
    console.log("server running on...... http://localhost:3000");
})