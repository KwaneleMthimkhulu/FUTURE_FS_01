const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

const PORT = 3000;

mongoose.connect(
    "mongodb+srv://kwanelefaniza2_db_user:Kwanelerh@2006@kwaneleportfoliodb.s22lhmp.mongodb.net/?appName=KwanelePortfolioDB"
)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((error) => {
    console.log(error);
});

app.get("/", (req, res) => {
    res.send("Backend and MongoDB are running!");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});