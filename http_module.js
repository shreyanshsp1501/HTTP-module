// const http = require("http");
// const server = http.createServer((req, res) => {
//     console.log(req.url);
//     res.writeHead(200, {
//         "content-type": "text/plain",
//         "custom-header": "Hello to myself"
//     });
//     res.end("hello ECE");
// });
// server.listen(3000, "127.0.0.1", () => {
//     console.log("server is running...");
// });
//    fs.readFile('config.JSON', (err, data) => {
//        if (err) {
//            console.log(err);
//        }
//        else {
//            console.log(data);
//        }
//    });
   

   import http from 'http'
   import fs from 'fs'
    const data = fs.readFileSync("config.JSON")
    http.createServer((req, res)=>{
        if(req.url === '/'){
            req.end("home page")
        }
        else if
            (req.url == "/config"){
                res.end(JSON.stringify(data))
        }
        else{
            res.end("page not found")
        }


    })
    server.listen(3000 , ()=>{
        console.log("server is running...")
    })