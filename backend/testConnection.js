const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());


app.post("/contact", (req, res)=>{

    console.log("New Message:");
    console.log(req.body);

    res.send("Message received successfully!");

});


app.listen(PORT, ()=>{

    console.log(`Server running on port ${PORT}`);

});