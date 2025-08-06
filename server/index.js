// server/index.js

const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Database Setup ---
const db = new sqlite3.Database('./database.db', (err) => {
    if (err) {
        console.error("Error opening database", err.message);
    } else {
        console.log("Connected to the SQLite database.");
        // Create tables if they don't exist
        db.serialize(() => {
            // Users table
            db.run(`CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL
            )`);

            // Doctors table
            db.run(`CREATE TABLE IF NOT EXISTS doctors (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                specialization TEXT,
                experience INTEGER,
                location TEXT,
                clinic TEXT,
                consultationFees INTEGER,
                availability TEXT,
                patientStories INTEGER,
                satisfaction INTEGER,
                image TEXT
            )`);

            // Medical Records table
            db.run(`CREATE TABLE IF NOT EXISTS medical_records (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                type TEXT NOT NULL,
                date TEXT NOT NULL,
                doctor TEXT
            )`);
            
            // Consultations table
            db.run(`CREATE TABLE IF NOT EXISTS consultations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                issue TEXT NOT NULL,
                doctorType TEXT NOT NULL,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )`);

            // Medicines table
            db.run(`CREATE TABLE IF NOT EXISTS medicines (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                price REAL,
                description TEXT,
                image TEXT
            )`);

            // Orders table
            db.run(`CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                customerName TEXT NOT NULL,
                address TEXT NOT NULL,
                totalBill REAL NOT NULL,
                items TEXT NOT NULL,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )`);
            
            // Hospitals table
            db.run(`CREATE TABLE IF NOT EXISTS hospitals (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                location TEXT NOT NULL,
                image TEXT
            )`);

            console.log("Tables are ready.");
        });
    }
});


// Middleware
app.use(cors());
app.use(express.json());


// --- API Routes ---

// GET Doctors
app.get('/api/doctors', (req, res) => {
    const { location, specialization, limit } = req.query;
    let query = "SELECT * FROM doctors WHERE 1=1";
    const params = [];

    if (location) {
        query += " AND location LIKE ?";
        params.push(`%${location}%`);
    }
    if (specialization) {
        query += " AND specialization LIKE ?";
        params.push(`%${specialization}%`);
    }
    if (limit) {
        query += " LIMIT ?";
        params.push(parseInt(limit, 10));
    }

    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// POST a new consultation
app.post('/api/consultations', (req, res) => {
    const { name, issue, doctorType } = req.body;
    if (!name || !issue || !doctorType) {
        return res.status(400).json({ message: 'Please fill out all fields.' });
    }

    const query = `INSERT INTO consultations (name, issue, doctorType) VALUES (?, ?, ?)`;
    db.run(query, [name, issue, doctorType], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({ message: `Thank you, ${name}! Our team will contact you soon regarding your consultation for a ${doctorType}.` });
    });
});


// GET Medical Records
app.get('/api/records', (req, res) => {
    db.all("SELECT * FROM medical_records", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// POST to book a test
app.post('/api/book-test', (req, res) => {
    const { testName, patientName } = req.body;
    if (!testName || !patientName) {
        return res.status(400).json({ message: 'Please provide all details for the test booking.' });
    }
    // Note: This data is not being saved to the database in this version,
    // as there was no corresponding table in the original code.
    // To persist this, a 'test_bookings' table would be needed.
    console.log('New Test Booking:', { testName, patientName });
    res.status(200).json({ message: `Test "${testName}" has been booked for ${patientName}. You will receive a confirmation shortly.` });
});


// GET Locations (still from memory as it's static)
const locations = [
  "Bangalore", "Mumbai", "Delhi", "Chennai", "Kolkata",
  "Hyderabad", "Pune", "Ahmedabad", "Jaipur", "Lucknow"
];

app.get('/api/locations', (req, res) => {
  res.json(locations);
});


// GET Hospitals
app.get('/api/hospitals', (req, res) => {
    const { location } = req.query;
    let query = "SELECT * FROM hospitals";
    const params = [];

    if (location) {
        query += " WHERE location LIKE ?";
        params.push(`%${location}%`);
    }

    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});


// GET Medicines
app.get('/api/medicines', (req, res) => {
    const { search } = req.query;
    let query = "SELECT * FROM medicines";
    const params = [];

    if (search) {
        query += " WHERE name LIKE ?";
        params.push(`%${search}%`);
    }
    
    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// POST a new medicine order
app.post('/api/orders', (req, res) => {
    const { orderItems, total, address, name } = req.body;
    if (!orderItems || !total || !address || !name) {
        return res.status(400).json({ message: 'Missing order details.' });
    }

    const query = `INSERT INTO orders (customerName, address, totalBill, items) VALUES (?, ?, ?, ?)`;
    // Storing items as a JSON string.
    const itemsJson = JSON.stringify(orderItems); 
    
    db.run(query, [name, address, total, itemsJson], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({ message: `Thank you, ${name}! Your order has been placed successfully.` });
    });
});


// --- Auth Routes ---

// Signup
app.post('/api/auth/signup', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
    }
    
    // In a real app, hash the password before storing it
    const query = `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`;
    db.run(query, [name, email, password], function(err) {
        if (err) {
            // Using a unique constraint on email, so check for that error
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ message: 'User with this email already exists.' });
            }
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ 
            message: 'Signup successful!', 
            user: { id: this.lastID, name: name, email: email } 
        });
    });
});


// Login
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    const query = `SELECT * FROM users WHERE email = ? AND password = ?`;
    // Note: Storing plain text passwords is not secure. Use a library like bcrypt in a real application.
    db.get(query, [email, password], (err, user) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }
        res.status(200).json({ 
            message: 'Login successful!', 
            user: { id: user.id, name: user.name, email: user.email } 
        });
    });
});


// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            return console.error(err.message);
        }
        console.log('Closed the database connection.');
        process.exit(0);
    });
});