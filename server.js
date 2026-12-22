const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let options = [];
let nextld = 1;

app.get("/options", (req,res)=> {
    res.json(options);

})

app.post("/options", (req, res) => {
    const text = (req.body.text||"").trim();
    if(!text) {
        return res.status(400).json({error: "text is required"});

    }
    const option = {id: nextld++, text:text};
    options.push(option);
    res.status(201).json(option);

})

app.delete("/options/:id", (req,res) =>  {
    options = options.filter(o=>o.id !== Number(req.params.id));
    res.status(204).end();

})

app.listen(3000, () => console.log("API running on port 3000"));
