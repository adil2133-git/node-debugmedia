//Basic js

// console.log("Running")

// const arr = ['a','b','c']
// arr.push("d");
// console.log(arr)

// const newArr = [...arr,"e"]
// console.log(newArr)

// function newFunc(){
//     console.log("Running")
// }

// newFunc()

// const arfunc = () => 10
// console.log(arfunc())



//Node


// const interval = setInterval(() => {
//     console.log("Running")
// },1000)


// setTimeout(() => {
//     console.log("Running")
// },5000)

// setTimeout(() => {
//     clearInterval(interval)
// },3000)


const path = require("path")

// console.log(path.basename(__filename)) 
// console.log(path.dirname(__filename)) 
// console.log(path.parse(__filename)) 
// console.log(path.extname(__filename)) 
// console.log(path.join(__dirname, "api", "script.js")); 


const fs = require("fs")

// fs.mkdir(path.join(__dirname, "/api2/api3/index.html"), {}, (err) => {
//     if(err) throw err;
// })

// fs.rmdir(path.join(__dirname, "/api2"), {recursive: true}, (err) => {
//     if(err) throw err;
// })

// fs.writeFile(path.join(__dirname, "api","api.txt"), "User name: Adil", (err) => {
//     if(err) throw err;
// })


// fs.appendFile(path.join(__dirname, "api","api.txt"), "\n User name: Abubacker", (err) => {
//     if(err) throw err;
// })

fs.readFile(path.join(__dirname, "api","api.txt"), "utf8", (err, data) => {
    if(err) throw err;

    console.log(data)
})

// console.log(fs)