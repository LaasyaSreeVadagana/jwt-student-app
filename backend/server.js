

<<<<<<< HEAD
=======


>>>>>>> feature-student
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();

// CORS configuration
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://jwt-student-app-zeta.vercel.app"
    ]
}));

app.use(express.json());

// Server configuration
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "student_management_secret";

<<<<<<< HEAD
if (!JWT_SECRET) {
    console.error("ERROR: JWT_SECRET is missing");
    process.exit(1);
}

// Demo users and students
let users = [];

let students = [
    { id: 1, name: "Ravi", course: "Java Full Stack" },
    { id: 2, name: "Kiran", course: "ReactJS" },
    { id: 3, name: "Suresh", course: "Angular" }
];

// Home route
app.get("/", (req, res) => {
    res.send("Student Management Backend is running!");
});

// Initialize admin user
async function initializeUser() {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    users = [{
=======
// Demo users
const users = [
    {
>>>>>>> feature-student
        id: 1,
        username: "admin",
        password: bcrypt.hashSync("admin123", 10)
    }
];

// Student records
let students = [
    { id: 1, name: "Ravi", course: "Java Full Stack" },
    { id: 2, name: "Sita", course: "React JS" }
];

// Login API
app.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = users.find(u => u.username === username);

        if (!user || !await bcrypt.compare(password, user.password)) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username },
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            message: "Login successful",
            token
        });

    } catch (error) {
<<<<<<< HEAD
        console.error("LOGIN ERROR:", error);

        res.status(500).json({
            message: "Login server error"
        });
    }
});

// JWT authentication middleware
function verifyToken(req, res, next) {
=======
        res.status(500).json({ message: "Server error" });
    }
});

// Authentication middleware
function authenticateToken(req, res, next) {
>>>>>>> feature-student
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Access denied. Please login."
        });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({
                message: "Invalid or expired token"
            });
        }

        req.user = user;
        next();
<<<<<<< HEAD

    } catch (error) {
        res.status(403).json({
            message: "Invalid or expired token"
        });
    }
}

// Get all students
app.get("/api/students", verifyToken, (req, res) => {
    res.json({
        message: "Students retrieved successfully",
        user: req.user.username,
        students
    });
=======
    });
}

// Get all students
app.get("/students", authenticateToken, (req, res) => {
    res.json(students);
>>>>>>> feature-student
});

// Add student
app.post("/students", authenticateToken, (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and course are required"
        });
    }

    // Check duplicate names
    const duplicate = students.find(
        student =>
            student.name.trim().toLowerCase() ===
            name.trim().toLowerCase()
    );

    if (duplicate) {
        return res.status(409).json({
            message: "Duplicate names not allowed!"
        });
    }

    const newStudent = {
        id: Date.now(),
        name: name.trim(),
        course: course.trim()
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// Delete student
app.delete("/students/:id", authenticateToken, (req, res) => {
    const id = Number(req.params.id);

<<<<<<< HEAD
    students = students.filter(student => student.id !== id);
=======
    const index = students.findIndex(student => student.id === id);
>>>>>>> feature-student

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});

<<<<<<< HEAD
// Start server
initializeUser()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.error("Server initialization failed:", error);
        process.exit(1);
    });

=======
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
>>>>>>> feature-student
