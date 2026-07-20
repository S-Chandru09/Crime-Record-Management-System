-- ==========================================
-- CRIME RECORD MANAGEMENT SYSTEM
-- Complete SQL Script
-- ==========================================

DROP DATABASE IF EXISTS Crime_Record_Management;

CREATE DATABASE Crime_Record_Management;

USE Crime_Record_Management;

-- ==========================================
-- TABLE: Police Stations
-- ==========================================

CREATE TABLE Police_Stations(
    station_id INT AUTO_INCREMENT PRIMARY KEY,
    station_name VARCHAR(100) NOT NULL
);

-- ==========================================
-- TABLE: Crime Types
-- ==========================================

CREATE TABLE Crime_Types(
    crime_type_id INT AUTO_INCREMENT PRIMARY KEY,
    type_name VARCHAR(100) NOT NULL
);

-- ==========================================
-- TABLE: Officers
-- ==========================================

CREATE TABLE Officers(
    officer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    station_id INT,

    FOREIGN KEY(station_id)
    REFERENCES Police_Stations(station_id)
);

-- ==========================================
-- TABLE: Cases
-- ==========================================

CREATE TABLE Cases(
    case_id INT AUTO_INCREMENT PRIMARY KEY,
    case_number VARCHAR(50) UNIQUE NOT NULL,
    crime_type_id INT,
    station_id INT,

    FOREIGN KEY(crime_type_id)
    REFERENCES Crime_Types(crime_type_id),

    FOREIGN KEY(station_id)
    REFERENCES Police_Stations(station_id)
);

-- ==========================================
-- TABLE: Victims
-- ==========================================

CREATE TABLE Victims(
    victim_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- ==========================================
-- TABLE: Criminals
-- ==========================================

CREATE TABLE Criminals(
    criminal_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- ==========================================
-- TABLE: Case_Victims
-- ==========================================

CREATE TABLE Case_Victims(
    case_id INT,
    victim_id INT,

    PRIMARY KEY(case_id, victim_id),

    FOREIGN KEY(case_id)
    REFERENCES Cases(case_id),

    FOREIGN KEY(victim_id)
    REFERENCES Victims(victim_id)
);

-- ==========================================
-- TABLE: Case_Criminals
-- ==========================================

CREATE TABLE Case_Criminals(
    case_id INT,
    criminal_id INT,

    PRIMARY KEY(case_id, criminal_id),

    FOREIGN KEY(case_id)
    REFERENCES Cases(case_id),

    FOREIGN KEY(criminal_id)
    REFERENCES Criminals(criminal_id)
);

-- ==========================================
-- INSERT DATA
-- ==========================================

INSERT INTO Police_Stations(station_name)
VALUES
('MG Road Police Station'),
('Whitefield Police Station'),
('Electronic City Police Station');

INSERT INTO Crime_Types(type_name)
VALUES
('Theft'),
('Murder'),
('Cyber Crime'),
('Fraud'),
('Kidnapping');

INSERT INTO Officers(name,station_id)
VALUES
('Rahul',1),
('Arun',1),
('Sneha',2),
('Priya',3),
('Kiran',2);

INSERT INTO Cases(case_number,crime_type_id,station_id)
VALUES
('CR1001',1,1),
('CR1002',3,2),
('CR1003',2,1),
('CR1004',4,3),
('CR1005',5,2);

INSERT INTO Victims(name)
VALUES
('Ramesh'),
('Sita'),
('Ajay'),
('Kavya'),
('Manoj');

INSERT INTO Criminals(name)
VALUES
('Vijay'),
('Mahesh'),
('Ravi'),
('Kumar'),
('Suresh');

INSERT INTO Case_Victims
VALUES
(1,1),
(2,2),
(3,3),
(4,4),
(5,5);

INSERT INTO Case_Criminals
VALUES
(1,2),
(2,3),
(3,1),
(4,5),
(5,4);

-- ==========================================
-- DISPLAY TABLES
-- ==========================================

SELECT * FROM Police_Stations;

SELECT * FROM Crime_Types;

SELECT * FROM Officers;

SELECT * FROM Cases;

SELECT * FROM Victims;

SELECT * FROM Criminals;

SELECT * FROM Case_Victims;

SELECT * FROM Case_Criminals;

-- ==========================================
-- JOIN QUERIES
-- ==========================================

-- Officer with Station

SELECT
o.officer_id,
o.name,
p.station_name
FROM Officers o
JOIN Police_Stations p
ON o.station_id=p.station_id;

-- Cases with Crime Type

SELECT
c.case_number,
ct.type_name
FROM Cases c
JOIN Crime_Types ct
ON c.crime_type_id=ct.crime_type_id;

-- Cases with Station

SELECT
c.case_number,
p.station_name
FROM Cases c
JOIN Police_Stations p
ON c.station_id=p.station_id;

-- Victim Details

SELECT
c.case_number,
v.name AS Victim
FROM Cases c
JOIN Case_Victims cv
ON c.case_id=cv.case_id
JOIN Victims v
ON cv.victim_id=v.victim_id;

-- Criminal Details

SELECT
c.case_number,
cr.name AS Criminal
FROM Cases c
JOIN Case_Criminals cc
ON c.case_id=cc.case_id
JOIN Criminals cr
ON cc.criminal_id=cr.criminal_id;

-- Complete Crime Report

SELECT
c.case_number,
ct.type_name,
ps.station_name,
v.name AS Victim,
cr.name AS Criminal
FROM Cases c
JOIN Crime_Types ct
ON c.crime_type_id=ct.crime_type_id
JOIN Police_Stations ps
ON c.station_id=ps.station_id
JOIN Case_Victims cv
ON c.case_id=cv.case_id
JOIN Victims v
ON cv.victim_id=v.victim_id
JOIN Case_Criminals cc
ON c.case_id=cc.case_id
JOIN Criminals cr
ON cc.criminal_id=cr.criminal_id;

-- Number of Cases in each Police Station

SELECT
ps.station_name,
COUNT(c.case_id) AS Total_Cases
FROM Police_Stations ps
LEFT JOIN Cases c
ON ps.station_id=c.station_id
GROUP BY ps.station_name;

-- Number of Cases by Crime Type

SELECT
ct.type_name,
COUNT(c.case_id) AS Total_Cases
FROM Crime_Types ct
LEFT JOIN Cases c
ON ct.crime_type_id=c.crime_type_id
GROUP BY ct.type_name;

-- Officers Count in each Police Station

SELECT
ps.station_name,
COUNT(o.officer_id) AS Officers
FROM Police_Stations ps
LEFT JOIN Officers o
ON ps.station_id=o.station_id
GROUP BY ps.station_name;


-- ==========================================
-- END OF PROJECT
-- ==========================================