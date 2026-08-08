// Q 1

const path = require("path");
const fs = require("fs");
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");

function showPath() {
    console.log("File:", __filename);
    console.log("Dir:", __dirname);
}

showPath();

// Q 2

function getFileName(filePath) {
    return path.basename(filePath);
}

console.log(getFileName("/user/files/report.pdf"));

// Q 3

function buildPath(obj) {
    return path.format(obj);
}

console.log(buildPath({
    dir: "/folder",
    name: "app",
    ext: ".js"
}));

// Q 4

function getExtension(filePath) {
    return path.extname(filePath);
}

console.log(getExtension("/docs/readme.md"));

// Q 5 

function parsePath(filePath) {
    const parsed = path.parse(filePath);

    return {
        Name: parsed.name,
        Ext: parsed.ext
    };
}

console.log(parsePath("/home/app/main.js"));

// Q 6

function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}

console.log(isAbsolutePath("/home/user/file.txt"));

// Q 7

function joinPaths(...segments) {
    return path.join(...segments);
}

console.log(joinPaths("src", "components", "App.js"));

// Q 8

function resolvePath(filePath) {
    return path.resolve(filePath);
}

console.log(resolvePath("./index.js"));

// Q 9

function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// Q 10

function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            return;
        }

        console.log("The test.txt is deleted.");
    });
}

deleteFile("./test.txt");


// Q 11

function createFolder(folderName) {
    fs.mkdirSync(folderName, { recursive: true });
    console.log("Success");
}

createFolder("./newFolder");

// Q 12 

const EventEmitter = require("events");

const event = new EventEmitter();

event.on("start", () => {
    console.log("Welcome event triggered!");
});

event.emit("start");

// Q 13

event.on("login", (username) => {
    console.log("User logged in:", username);
});

event.emit("login", "Sohila");

// Q 14

const content = fs.readFileSync("./notes.txt", "utf8");

console.log(content);

// Q 15

fs.writeFile("./async.txt", "Async save", (err) => {
    if (err) {
        console.log("Error:", err.message);
        return;
    }

    console.log("File written successfully");
});

// Q 16

function checkDirectory(directoryPath) {
    return fs.existsSync(directoryPath);
}

console.log(checkDirectory("./newFolder"));

// Q 17

function getSystemInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getSystemInfo());

// Q 18

const readStream = fs.createReadStream("./big.txt");

readStream.on("data", (chunk) => {
    console.log(chunk.toString());
});

readStream.on("end", () => {
    console.log("Reading completed");
});

// Q 19

const readFile = fs.createReadStream("./big.txt");
const writeFile = fs.createWriteStream("./copy.txt");

readFile.on("data", (chunk) => {
    writeFile.write(chunk);
});

readFile.on("end", () => {
    writeFile.end();
    console.log("File copied using streams");
});

// Q 20

pipeline(
    fs.createReadStream("./big.txt"),
    zlib.createGzip(),
    fs.createWriteStream("./data.txt.gz"),
    (err) => {
        if (err) {
            console.log("Error:", err.message);
            return;
        }

        console.log("File compressed successfully");
    }
);