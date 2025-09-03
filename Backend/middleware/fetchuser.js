let jwt = require('jsonwebtoken');
const jwt_secret = "secreteverytimenothing"
const fetchuser = (req , res , next)=>{
    // getting the user from auth token and add id to req object
    const token = req.header('auth-token');
    if(!token){
        return res.status(401).send({error : "please authenticate using a valid token"})
    }
    try {
        // verifaying and comparing token
       const data = jwt.verify(token , jwt_secret);
       req.user = data.user
        next(); 
    } catch (error) {
        return res.status(401).send({error : "please authenticate using a valid token"})
    }
    
}
module.exports = fetchuser ;