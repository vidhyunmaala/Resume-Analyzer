const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "vidhyun3010",
    database: "resume_analyzer"
});
db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("Database Connected");
    }
});
app.post("/analyze", (req, res) => {
    const { name, email, resumeText } = req.body;
    const skills = [
        "Java",
        "Python",
        "HTML",
        "CSS",
        "JavaScript",
        "MySQL",
        "Node.js",
        "React",
        "Git"
    ];
    let foundSkills = [];
    skills.forEach(skill => {
        if (resumeText.toLowerCase().includes(skill.toLowerCase())) {
            foundSkills.push(skill);
        }
    });
    let score = Math.round(
        (foundSkills.length / skills.length) * 100
    );
    const sql =
        "INSERT INTO resumes(name,email,resume_text,score) VALUES (?,?,?,?)";
    db.query(
        sql,
        [name, email, resumeText, score],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json({
                skills: foundSkills,
                score: score
            });
        }
    );
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});