const http = require("http")

const server = http.createServer((req,res) => {
    res.write("This is node.js");
    console.log(req.url);
    res.end();
})

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => console.log(`Server running on ${PORT}`))