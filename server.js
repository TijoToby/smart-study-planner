const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

let subjects = [];

if (fs.existsSync("subjects.json")) {
    subjects = JSON.parse(fs.readFileSync("subjects.json"));
}

app.get("/", (req, res) => {
    res.render("index", { subjects });
});

app.post("/add", (req, res) => {

    const {
        subject,
        date,
        difficulty,
        priority,
        progress
    } = req.body;

    subjects.push({
        id: Date.now(),
        subject,
        date,
        difficulty,
        priority,
        progress: Number(progress)
    });

    fs.writeFileSync(
        "subjects.json",
        JSON.stringify(subjects, null, 2)
    );

    res.redirect("/");
});

app.delete("/api/subjects/:id", (req, res) => {

    subjects = subjects.filter(
        item => item.id != req.params.id
    );

    fs.writeFileSync(
        "subjects.json",
        JSON.stringify(subjects, null, 2)
    );

    res.json({
        message: "Deleted Successfully"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});