const {linearSearch,binarySearch}=require('./searching.js')
// console.log(linearSearch([1,11,12,13],11));
// console.log(binarySearch([1,11,12,13],14));
// Now little demo that how node can actual make some changes or say create or say update any file.Node can easily do it so it has a good potential that it can act as a server.

// There are various packages or say method internally which node js provide.Also there are some external methods too.

// One of it is fs and fs/promise.
// fs is a cb and fs/promise is also a cb but depends on promises.

const fs = require('fs/promises');

async function readSampleFile() {
    const data = await fs.readFile('./sample.txt', 'utf-8');
    console.log(data);
}
readSampleFile()

async function writeSampleFile() {
    await fs.writeFile('./sample.txt', 'Hello World');
}
writeSampleFile();

async function appendSampleFile() {
    await fs.appendFile('./sample.txt',"Hello World")
}
appendSampleFile()