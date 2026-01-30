// // const http = require("http");

// // const server = http.createServer((req, res) => {
// //     if (req.method === "GET" && req.url === "/about") {
// //         res.writeHead(200, { 'Content-Type': "text/plain" })
// //         res.end('Hello from Node.js')
// //     }
// //     else {
// //         res.writeHead(404, {
// //             "Content-Type": "text/plain"
// //         })
// //         res.end("Not Found: (')")
// //     }
// // })

// // const PORT = 3000;
// // server.listen(PORT, () => {
// //     console.log(`Raw server running on http://localhost:${PORT}`);
// // });
























// const http = require('http');


// const server = http.createServer((req, res) => {
//     if (req.method === 'GET' && req.url === '/about') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         res.end('Hello from Node.js')
//     }
//     else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         res.end('Not Found : (');
//     }

// });

// const PORT = 3000;
// server.listen(PORT, () => {
//     console.log(`Raw server running on http://localhost:${PORT}`);
// })


const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/My-week-2-API', (req, res) => {
    res.status(200).send('Hello from Express.js');
});
app.post('/user', (req, res) => {
    const  {name, email} = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }
    res.status(201).json({ message: `Hello ${name}!` });
});

app.get('/user/:id', (req, res) => {
    const userid = req.params.id;
    res.status(200).json(userid);
});

app.listen(PORT, () => {
    console.log(`Express server running on http://localhost:${PORT}`);
});
