const express = require("express");
const fs = require("fs");
const mongoose = require("mongoose");
const Note = require("./models/note");

const app = express()
const PORT = 3000

app.use(express.json())
app.use(express.static("public"))

mongoose.connect("mongodb://127.0.0.1:27017/notesDB")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

const FILE = "notes.json"

function readNotes()
{
    const data = fs.readFileSync(FILE);
    return JSON.parse(data)
}

function writeNotes(notes)
{
    fs.writeFileSync(FILE, JSON.stringify(notes))
}

app.get("/notes", async (req,res)=>{
    const notes = await Note.find();
    res.json(notes);
});

app.post("/notes", async (req,res)=>{
    const newNote = new Note({
        text: req.body.text
    });

    await newNote.save();

    res.send("Note added");
});

app.delete("/notes/:id", async (req,res)=>{
    try{

        await Note.findByIdAndDelete(req.params.id);

        res.json({message:"Note deleted"});

    }catch(err){

        res.status(500).json({error:"Delete failed"});
    }

});

app.listen(PORT, () => {
    console.log("Server running on port ${PORT}")
})
