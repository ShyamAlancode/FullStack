// console.log('Start');

// setTimeout(()=>{
//     console.log("hello world 1....");
// },2000)

// setTimeout(()=>{
//     console.log("hello world 2.....");
// },0)

// Promise.resolve().then(()=>{
//     console.log("calling promise");
// })

// async function hello(){
//     return "Hello";
// }

// const greet=hello();

// greet.then((result)=>{
//     console.log(result);
// })

// console.log("End")

// const os=require('os')
// console.log(os);
// console.log(os.freemem());
// console.log(os.hostname());


// const fs = require("fs");
// fs.writeFile("test.txt", "Hello World", (err) => {
//   if (err) throw err;
//   console.log("File created");

//   fs.appendFile("test.txt", "Hello World", (err) => {
//     if (err) throw err;
//     console.log("File updated");

//     fs.readFile("test.txt", "utf8", (err, data) => {
//       if (err) throw err;
//       console.log(data);
//     });
//   });
// });

// fs.unlink("test.txt", (err) => {
//   if (err) throw err;
//   console.log("File deleted");
// })
/*
const http = require("http");
const PORT = 5000;

const server = http.createServer((req, res) => {

    console.log("Request received");

    if (req.url === "/home") {

        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end("<h1>Welcome to Home Page</h1>");

    } 
    else if (req.url === "/contact") {

        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end("<h1>Contact Page</h1>");

    } 
    else if (req.url === "/products") {
        res.writeHead(200, {'Content-Type': 'application/json'});
        const products = [
            { id: 1, name: "Product 1", price: 10 },
            { id: 2, name: "Product 2", price: 20 },
            { id: 3, name: "Product 3", price: 30 }
        ];
        res.end(JSON.stringify(products));
    }
    else {

        res.writeHead(404, {'Content-Type': 'text/html'});
        res.end("<h1>404 - Page Not Found</h1>");

    }

});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
*/


/*
const express = require("express");

const PORT = 4000;
const server = express();

server.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to Home Page</h1>");
});

server.get("/home", (req, res) => {
  res.status(200).send("Welcome to Home Page");
});

server.listen(PORT, () => {
  console.log(`Server is Running on http://localhost:${PORT}/`);
});


*/
const express = require('express');

const PORT = 4000;
const server = express();

const products = [
    { id: 1, name: "Product 1", price: 10 },
    { id: 2, name: "Product 2", price: 20 },
    { id: 3, name: "Product 3", price: 30 }
];

server.get('/', (req, res) => {
    res.status(200).json({ message: "Server is running", endpoints: ["/product", "/product/:id"] });
});

server.get('/product', (req, res) => {
    res.status(200).json(products);
});

server.get('/product/:id', (req, res) => {
    const product = products.find((p) => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
});

server.listen(PORT, () => {
    console.log(`Server is Running on http://localhost:${PORT}/`);
});