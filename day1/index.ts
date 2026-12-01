const fs = require("fs");
const data = fs.readFileSync("./day1/example.txt", "utf8").split("\r\n").map((str: string) => Number(str));

const uniqueIds = new Set([...data.sort((a: number, b: number) => b - a)])
let countData: { id: number, count: number }[] = [];

uniqueIds.forEach((id: number) => {
    let count = 0;
    data.forEach((num: number) => {
        if (num === id) count++
    })
    countData.push({ id, count })
})

let sortedData = countData.sort((a, b) => b.count - a.count)


const multiply = () => {
    let multiplied = 0;
    for (let i = 0; i < 3; i++) {
        if (!multiplied) multiplied = sortedData[i].id
        else multiplied = multiplied * sortedData[i].id
    }
    return multiplied
}

console.log('Part 1')
console.log(multiply())

sortedData = sortedData.reverse();

console.log('Part 1')
console.log(multiply())
