const http = require('http');
import fs from'fs'
const homePage = fs.readFileSync("home.html")
const server = http.createServer((req, res) => {

    console.log("HELLO WORLD");
    console.log("URL:", req.url);

    if (req.url === "/") {
        res.end("hello from home page");
    }
    else if (req.url === "/about") {
        res.end("about page");
    }
    else if (req.url === "/contact") {
        res.end("contacts");
    }
    else if (req.url === "/about-contact") {
        res.end("about contact");
    }
    else {
        res.end("Page Not Found");
    }

});

server.listen(3000, "127.0.0.1", () => {
    console.log("SERVER IS RUNNING");
});