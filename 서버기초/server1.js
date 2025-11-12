const http = require('http');
const fs = require('fs').promises;

http.createServer(async (req, res) => {
    try {
        const data = await fs.readFile('./html/signup.html');
        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        res.end(data);
    }  catch (error) {
        console.log(error);
        res.writeHead(500, {'Content-Type': 'text/plain; charset=utf-8'});
        res.end(errorr.message);
    }
})
.listen(8080, () => {
    console.log('listening to port 8080');
})

// http.createServer((req, res) => {
//     res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
//     res.end('<p>Hi, OpenResty and Nginx</p>');
// })
//
// .listen(8081, () => {
//     console.log('listening to port 8081');
// })