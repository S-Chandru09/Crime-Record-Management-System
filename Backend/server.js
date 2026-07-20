const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "root123",

    database: "crime_record_management"

});

db.connect((err)=>{

    if(err){

        console.log(err);

        return;

    }

    console.log("Connected to MySQL");

});
app.get("/",(req,res)=>{

    res.send("Backend is Working");

});
// ======================================
// CASES
// ======================================

// Get All Cases

app.get("/cases",(req,res)=>{

    db.query("SELECT * FROM Cases",(err,result)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json(result);

    });

});


// Add Case

app.post("/cases",(req,res)=>{

    const{

        case_number,

        crime_type_id,

        station_id

    }=req.body;

    const sql=

    `INSERT INTO Cases
    (case_number,crime_type_id,station_id)
    VALUES(?,?,?)`;

    db.query(sql,

    [case_number,crime_type_id,station_id],

    (err,result)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json({

            message:"Case Added"

        });

    });

});


// Update Case

app.put("/cases/:id",(req,res)=>{

    const id=req.params.id;

    const{

        case_number,

        crime_type_id,

        station_id

    }=req.body;

    const sql=

    `UPDATE Cases

    SET

    case_number=?,

    crime_type_id=?,

    station_id=?

    WHERE case_id=?`;

    db.query(

        sql,

        [

            case_number,

            crime_type_id,

            station_id,

            id

        ],

        (err,result)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json({

                message:"Case Updated"

            });

        }

    );

});


// Delete Case

app.delete("/cases/:id",(req,res)=>{

    db.query(

        "DELETE FROM Cases WHERE case_id=?",

        [req.params.id],

        (err,result)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json({

                message:"Case Deleted"

            });

        }

    );

});
// ======================================
// OFFICERS
// ======================================

// Get All Officers
app.get("/officers", (req, res) => {

    db.query("SELECT * FROM Officers", (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


// Add Officer
app.post("/officers", (req, res) => {

    const { name, station_id } = req.body;

    const sql = `
        INSERT INTO Officers(name, station_id)
        VALUES (?, ?)
    `;

    db.query(sql, [name, station_id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Officer Added"
        });

    });

});


// Update Officer
app.put("/officers/:id", (req, res) => {

    const id = req.params.id;

    const { name, station_id } = req.body;

    const sql = `
        UPDATE Officers
        SET
            name = ?,
            station_id = ?
        WHERE officer_id = ?
    `;

    db.query(sql, [name, station_id, id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Officer Updated"
        });

    });

});


// Delete Officer
app.delete("/officers/:id", (req, res) => {

    db.query(
        "DELETE FROM Officers WHERE officer_id = ?",
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Officer Deleted"
            });

        }
    );

});
// ======================================
// VICTIMS
// ======================================

// Get All Victims
app.get("/victims", (req, res) => {

    db.query("SELECT * FROM Victims", (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);

    });

});

// Add Victim
app.post("/victims", (req, res) => {

    const { name } = req.body;

    db.query(
        "INSERT INTO Victims(name) VALUES(?)",
        [name],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Victim Added"
            });

        }
    );

});

// Update Victim
app.put("/victims/:id", (req, res) => {

    const { name } = req.body;

    db.query(
        "UPDATE Victims SET name=? WHERE victim_id=?",
        [name, req.params.id],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Victim Updated"
            });

        }
    );

});

// Delete Victim
app.delete("/victims/:id", (req, res) => {

    db.query(
        "DELETE FROM Victims WHERE victim_id=?",
        [req.params.id],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Victim Deleted"
            });

        }
    );

});
// ======================================
// CRIMINALS
// ======================================

// Get All Criminals
app.get("/criminals", (req, res) => {

    db.query("SELECT * FROM Criminals", (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);

    });

});

// Add Criminal
app.post("/criminals", (req, res) => {

    const { name } = req.body;

    db.query(
        "INSERT INTO Criminals(name) VALUES(?)",
        [name],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Criminal Added"
            });

        }
    );

});

// Update Criminal
app.put("/criminals/:id", (req, res) => {

    const { name } = req.body;

    db.query(
        "UPDATE Criminals SET name=? WHERE criminal_id=?",
        [name, req.params.id],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Criminal Updated"
            });

        }
    );

});

// Delete Criminal
app.delete("/criminals/:id", (req, res) => {

    db.query(
        "DELETE FROM Criminals WHERE criminal_id=?",
        [req.params.id],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Criminal Deleted"
            });

        }
    );

});
// ======================================
// POLICE STATIONS
// ======================================

// Get All Stations
app.get("/stations", (req, res) => {

    db.query("SELECT * FROM Police_Stations", (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);

    });

});

// Add Station
app.post("/stations", (req, res) => {

    const { station_name } = req.body;

    db.query(
        "INSERT INTO Police_Stations(station_name) VALUES(?)",
        [station_name],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Station Added"
            });

        }
    );

});

// Update Station
app.put("/stations/:id", (req, res) => {

    const { station_name } = req.body;

    db.query(
        "UPDATE Police_Stations SET station_name=? WHERE station_id=?",
        [station_name, req.params.id],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Station Updated"
            });

        }
    );

});

// Delete Station
app.delete("/stations/:id", (req, res) => {

    db.query(
        "DELETE FROM Police_Stations WHERE station_id=?",
        [req.params.id],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Station Deleted"
            });

        }
    );

});
// ======================================
// CRIME TYPES
// ======================================

// Get All Crime Types
app.get("/crime-types", (req, res) => {

    db.query("SELECT * FROM Crime_Types", (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);

    });

});

// Add Crime Type
app.post("/crime-types", (req, res) => {

    const { type_name } = req.body;

    db.query(
        "INSERT INTO Crime_Types(type_name) VALUES(?)",
        [type_name],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Crime Type Added"
            });

        }
    );

});

// Update Crime Type
app.put("/crime-types/:id", (req, res) => {

    const { type_name } = req.body;

    db.query(
        "UPDATE Crime_Types SET type_name=? WHERE crime_type_id=?",
        [type_name, req.params.id],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Crime Type Updated"
            });

        }
    );

});

// Delete Crime Type
app.delete("/crime-types/:id", (req, res) => {

    db.query(
        "DELETE FROM Crime_Types WHERE crime_type_id=?",
        [req.params.id],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json({
                message: "Crime Type Deleted"
            });

        }
    );

});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
app.post("/cases", (req, res) => {

    const { case_number, crime_type_id, station_id } = req.body;

    const sql = `
        INSERT INTO Cases
        (case_number, crime_type_id, station_id)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [case_number, crime_type_id, station_id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Case Added"
        });

    });

});