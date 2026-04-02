const Student = require("./models/Student");
const express = require("express")
const cors =require("cors")
const app = express();
app.use(express.json());
app.use(cors())

app.get("/",(req,res)=>{
    res.send("Run on default Page")
})
app.get("/gs", async(req,res)=>{
    let users = await Student.find()
    res.json(users)

})

app.post("/add", async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.json(student);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

app.listen(9000,()=>{
    console.log("Run Succesfully")
})