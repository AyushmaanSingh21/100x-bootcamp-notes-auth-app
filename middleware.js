//middleware to check if they have send the right header , extract who this user is from token 
const jwt = require('jsonwebtoken');

function authmiddleware(req, res, next){
const token = req.headers.token;


if(!token){
    res.status(403).send({
        message: "you are not logged in"
    })
    return;
}

const decoded = jwt.verify(token, "ayushmaan21");
const username = decoded.username;

if(!username){
    res.status(403).json({
        message: "malformed token"
    })
    return;
}

req.username = username;

next();
}

module.exports = {
    authmiddleware
}