
const http = require("http");
const fs = require("fs");
 
const server = http.createServer((req, res) => {
 
    // POST - Add new user
    if (req.method === "POST" && req.url === "/user") {
 
        let body = "";
 
        req.on("data", (chunk) => {
            body += chunk;
        });
 
        req.on("end", () => {
            let newUser;
            try {
                newUser = JSON.parse(body);
            } catch (e) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Invalid JSON." }));
                return;
            }
 
            fs.readFile("users.json", "utf8", (err, data) => {
                if (err) {
                    res.writeHead(500, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "Error reading users file." }));
                    return;
                }
 
                const users = JSON.parse(data);
 
                const emailExists = users.some(user => user.email === newUser.email);
 
                if (emailExists) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "Email already exists." }));
                    return;
                }
 
                // Fixed: use Math.max instead of relying on last array element
                const newId = users.length > 0
                    ? Math.max(...users.map(u => u.id)) + 1
                    : 1;
 
                newUser.id = newId;
                users.push(newUser);
 
                fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
                    if (err) {
                        res.writeHead(500, { "Content-Type": "application/json" });
                        res.end(JSON.stringify({ message: "Error saving user." }));
                        return;
                    }
 
                    res.writeHead(201, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "User added successfully." }));
                });
            });
        });
 
        return;
    }
 
 
    // PATCH - Update user
    if (req.method === "PATCH" && req.url.startsWith("/user/")) {
 
        const id = parseInt(req.url.split("/")[2]);
 
        let body = "";
 
        req.on("data", (chunk) => {
            body += chunk;
        });
 
        req.on("end", () => {
            let updatedData;
            try {
                updatedData = JSON.parse(body);
            } catch (e) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Invalid JSON." }));
                return;
            }
 
            fs.readFile("users.json", "utf8", (err, data) => {
                if (err) {
                    res.writeHead(500, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "Error reading users file." }));
                    return;
                }
 
                const users = JSON.parse(data);
 
                const user = users.find(user => user.id === id);
 
                if (!user) {
                    res.writeHead(404, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "User ID not found." }));
                    return;
                }
 
                if (updatedData.name !== undefined) {
                    user.name = updatedData.name;
                }
 
                if (updatedData.age !== undefined) {
                    user.age = updatedData.age;
                }
 
                if (updatedData.email !== undefined) {
                    user.email = updatedData.email;
                }
 
                fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
                    if (err) {
                        res.writeHead(500, { "Content-Type": "application/json" });
                        res.end(JSON.stringify({ message: "Error updating user." }));
                        return;
                    }
 
                    // Fixed: generic message instead of "age updated" only
                    res.writeHead(200, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "User updated successfully." }));
                });
            });
        });
 
        return;
    }
 
 
    // DELETE - Delete user
    if (req.method === "DELETE" && req.url.startsWith("/user/")) {
 
        const id = parseInt(req.url.split("/")[2]);
 
        fs.readFile("users.json", "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Error reading users file." }));
                return;
            }
 
            const users = JSON.parse(data);
 
            const userIndex = users.findIndex(user => user.id === id);
 
            if (userIndex === -1) {
                res.writeHead(404, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "User ID not found." }));
                return;
            }
 
            users.splice(userIndex, 1);
 
            fs.writeFile("users.json", JSON.stringify(users, null, 2), (err) => {
                if (err) {
                    res.writeHead(500, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "Error deleting user." }));
                    return;
                }
 
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "User deleted successfully." }));
            });
        });
 
        return;
    }
 
 
    // GET - Get all users
    if (req.method === "GET" && req.url === "/user") {
 
        fs.readFile("users.json", "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Error reading users file." }));
                return;
            }
 
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(data);
        });
 
        return;
    }
 
    // GET - Get user by ID
    if (req.method === "GET" && req.url.startsWith("/user/")) {
 
        const id = parseInt(req.url.split("/")[2]);
 
        fs.readFile("users.json", "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Error reading users file." }));
                return;
            }
 
            const users = JSON.parse(data);
 
            const user = users.find(user => user.id === id);
 
            if (!user) {
                res.writeHead(404, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "User not found." }));
                return;
            }
 
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(user));
        });
 
        return;
    }
 
    // Not Found
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Not Found" }));
});
 
 
server.listen(3000, () => {
    console.log("Server running on port 3000");
});
 