const express = require("express");
const jwt = require("jsonwebtoken");
const { authmiddleware } = require("./middleware");

const app = express();
app.use(express.json());

const notes = [];
const users = [{
    username: "Ayushmaan",
    password: "123123"
}];

app.post("/signup", function(req, res){
    const username = req.body.username;
    const password = req.body.password;
    const userExists = users.find(user => user.username === username);
    if(userExists){
        return res.status(403).json({
            message: "User with this username already exists"
        })
    }

    users.push({
        username: username,
        password: password
    })

    res.json({
        message: "You have signed up"
    })
    
})

app.post("/signin", function(req, res){
    const username = req.body.username;
    const password = req.body.password;
    const userExists = users.find(user => user.username === username && user.password === password); ///stores the user 

    if(!userExists){
        res.status(403).json({
            message: "Wrong credentials"
        })
        return; //early return
    }

    //json web token
    const token = jwt.sign({
        username: username
    }, "ayushmaan21");

    res.json({
        token: token
    })
})


//for making/creating a new note (AUTHENTICATED ENDPOINT) POST create a note

app.post("/notes", authmiddleware, function(req, res){

    const username = req.username;
    const note = req.body.note;
    notes.push({note, username});

    res.json({
        "message": "Done"
    })
})

//for getting all the notes of that specific user (AUTHENTICATED ENDPOINT) GET
app.get("/notes", authmiddleware, function(req, res){

    const username = req.username;
    const userNotes = notes.filter(note => note.username === username);
    res.json({
        notes: userNotes
    })
})

//for serving the frontend 
app.get("/", function(req, res){
    res.sendFile("C:/Users/LENOVO/Desktop/100x_practise/week9-notes-app/frontend/index.html")
})

app.get("/signup", function(req, res){
    res.sendFile("C:/Users/LENOVO/Desktop/100x_practise/week9-notes-app/frontend/signup.html")
})

app.get("/signin", function(req, res){
    res.sendFile("C:/Users/LENOVO/Desktop/100x_practise/week9-notes-app/frontend/signin.html")
})

app.listen(3000);