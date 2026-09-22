const http = require('http');
const fs = require('fs');

fs.readFile('index.html', (err, data) => {

    if (err) {
        console.log(err);
    }
    else {
        console.log(data);
    }

});

const server = http.createServer((req, res) => {

    console.log("Hello World");

    const order = {
        orderId: 10987,
        des: "delhi",
        sourse: "Ghaziabad",
        username: "Shreyansh"
    };

    res.writeHead(200, {
        "Content-Type": "application/json",
        "custom-header": "Hello ECE"
    });

    res.end(JSON.stringify(order));

});

server.listen(3000, "127.0.0.1", () => {
    console.log("Server is running...");
});