
const express = require("express");

const app = express();

app.use(express.json());

let users = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Amit" }
];

// Get all users
app.get("/users", (req, res) => {
    res.json(users);
});

// Get a particular user
app.get("/users/:id", (req, res) => {
    const user = users.find(
        u => u.id === Number(req.params.id)
    );

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    res.set("Cache-Control","public, max-age=60")

    res.json(user);
});

// Create a user
app.post("/users", (req, res) => {
    const newUser = {
        id: Date.now(),
        name: req.body.name
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

// Delete a user
app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    users = users.filter(user => user.id !== id);

    res.status(204).send();
});
app.get("/profile",(req,res)=>{
    const token=req.header.authorization;
    if(!token){
        return res.status(401).json({
            message: "Authentication required"
        });
    }
    res.json({
            message: "Profile accessed",
        tokenReceived: true
    })
})
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
