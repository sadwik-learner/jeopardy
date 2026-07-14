const express = require("express");
const path=require("path");

const app = express();

app.use(express.static("public"));
app.use(express.json());

const questions = require("./data/questions");
const teams=require("./data/teams");
//home
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "double-down-jeopardy.html"));
});

//questions 
app.get("/questions", (req, res) => {
    res.json(questions);
});



//teams CRUD 
app.get("/teams", (req, res) => {
    res.json(teams);
});


app.post("/teams", (req, res) => {

    const { name , color} = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Team name is required"
        });
    }

    const newTeam = {
        id: teams.length + 1,
        name,
        color,
        score: 0
    };

    teams.push(newTeam);

    res.status(201).json({
        message: "Team created",
        team: newTeam
    });

});

app.put("/teams/:name/score", (req, res) => {

    const {name} = req.params;

    const { points } = req.body;

    const team = teams.find(team => team.name === name);

    if (!team) {
        return res.status(404).json({
            message: "Team not found"
        });
    }

    team.score += points;

    res.status(200).json({
        message: "Score updated",
        team
    });

});


app.listen(3000, () => {
    console.log("Server running");
});