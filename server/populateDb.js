const sqlite3 = require('sqlite3').verbose();

// --- Mock Data to be Inserted (with .png image URLs) ---
const doctors = [
    { id: 1, name: 'Dr. Sheelavathi Natraj', specialization: 'Dermatologist', experience: 21, location: 'JP Nagar, Bangalore', clinic: 'Sapphire Skin And Aesthetics Clinic', consultationFees: 800, availability: 'Available Today', patientStories: 1506, satisfaction: 94, image: 'https://placehold.co/100x100.png/E8F5E9/333?text=SN' },
    { id: 2, name: 'Dr. Priya Sharma', specialization: 'Pediatrician', experience: 15, location: 'Koramangala, Bangalore', clinic: 'Child Health Clinic', consultationFees: 700, availability: 'Available Tomorrow', patientStories: 1200, satisfaction: 98, image: 'https://placehold.co/100x100.png/E3F2FD/333?text=PS' },
    { id: 3, name: 'Dr. Ramesh Kumar', specialization: 'Dermatologist', experience: 18, location: 'Indiranagar, Bangalore', clinic: 'Skin & Hair Care Clinic', consultationFees: 900, availability: 'Available Today', patientStories: 2100, satisfaction: 96, image: 'https://placehold.co/100x100.png/FCE4EC/333?text=RK' },
];

const medicalRecords = [
    { id: 1, type: 'Blood Test Report', date: '2024-07-15', doctor: 'Dr. Mehta' },
    { id: 2, type: 'X-Ray Scan', date: '2024-06-20', doctor: 'Dr. Singh' },
    { id: 3, type: 'Prescription', date: '2024-05-10', doctor: 'Dr. Priya Sharma' },
];

const medicines = [
    { id: 1, name: 'Paracetamol 500mg', price: 25.50, description: 'For fever and pain relief.', image: 'https://placehold.co/300x300.png/E8F5E9/333?text=Paracetamol' },
    { id: 2, name: 'Ibuprofen 200mg', price: 45.00, description: 'Anti-inflammatory and painkiller.', image: 'https://placehold.co/300x300.png/E3F2FD/333?text=Ibuprofen' },
    { id: 3, name: 'Cetirizine 10mg', price: 30.00, description: 'Antihistamine for allergies.', image: 'https://placehold.co/300x300.png/FCE4EC/333?text=Cetirizine' },
    { id: 4, name: 'Amoxicillin 250mg', price: 75.00, description: 'Antibiotic for bacterial infections.', image: 'https://placehold.co/300x300.png/F3E5F5/333?text=Amoxicillin' },
    { id: 5, name: 'Loperamide 2mg', price: 20.00, description: 'For diarrhea relief.', image: 'https://placehold.co/300x300.png/E0F7FA/333?text=Loperamide' },
    { id: 6, name: 'Omeprazole 20mg', price: 90.00, description: 'For acid reflux and heartburn.', image: 'https://placehold.co/300x300.png/FFF9C4/333?text=Omeprazole' },
    { id: 7, name: 'Aspirin 75mg', price: 15.00, description: 'Blood thinner and pain relief.', image: 'https://placehold.co/300x300.png/F1F8E9/333?text=Aspirin' },
    { id: 8, name: 'Metformin 500mg', price: 60.00, description: 'For type 2 diabetes.', image: 'https://placehold.co/300x300.png/EDE7F6/333?text=Metformin' },
    { id: 9, name: 'Salbutamol Inhaler', price: 150.00, description: 'For asthma and COPD.', image: 'https://placehold.co/300x300.png/E1F5FE/333?text=Inhaler' },
    { id: 10, name: 'Atorvastatin 10mg', price: 120.00, description: 'To lower cholesterol.', image: 'https://placehold.co/300x300.png/FBE9E7/333?text=Atorvastatin' },
    { id: 11, name: 'Ranitidine 150mg', price: 40.00, description: 'Reduces stomach acid.', image: 'https://placehold.co/300x300.png/E8EAF6/333?text=Ranitidine' },
    { id: 12, name: 'Dextromethorphan Syrup', price: 85.00, description: 'Cough suppressant.', image: 'https://placehold.co/300x300.png/D1C4E9/333?text=Cough+Syrup' },
    { id: 13, name: 'Guaifenesin Syrup', price: 70.00, description: 'Expectorant for chesty coughs.', image: 'https://placehold.co/300x300.png/C5CAE9/333?text=Expectorant' },
    { id: 14, name: 'Clotrimazole Cream', price: 55.00, description: 'Antifungal cream.', image: 'https://placehold.co/300x300.png/BBDEFB/333?text=Antifungal' },
    { id: 15, name: 'Hydrocortisone Cream', price: 65.00, description: 'For skin irritation and rashes.', image: 'https://placehold.co/300x300.png/B3E5FC/333?text=Steroid+Cream' },
    { id: 16, name: 'Folic Acid 5mg', price: 22.00, description: 'Vitamin supplement.', image: 'https://placehold.co/300x300.png/B2EBF2/333?text=Folic+Acid' },
    { id: 17, name: 'Vitamin D3 60000 IU', price: 110.00, description: 'For bone health.', image: 'https://placehold.co/300x300.png/B2DFDB/333?text=Vitamin+D3' },
    { id: 18, name: 'Calcium Carbonate 500mg', price: 50.00, description: 'Calcium supplement.', image: 'https://placehold.co/300x300.png/C8E6C9/333?text=Calcium' },
    { id: 19, name: 'Iron Tablets', price: 95.00, description: 'For anemia.', image: 'https://placehold.co/300x300.png/DCEDC8/333?text=Iron' },
    { id: 20, name: 'Multivitamin Tablets', price: 200.00, description: 'General health supplement.', image: 'https://placehold.co/300x300.png/F0F4C3/333?text=Multivitamin' },
    { id: 21, name: 'Propranolol 40mg', price: 80.00, description: 'For high blood pressure and anxiety.', image: 'https://placehold.co/300x300.png/FFF59D/333?text=Propranolol' },
    { id: 22, name: 'Diazepam 5mg', price: 130.00, description: 'For anxiety and muscle spasms.', image: 'https://placehold.co/300x300.png/FFE082/333?text=Diazepam' },
    { id: 23, name: 'Ciprofloxacin 500mg', price: 160.00, description: 'Broad-spectrum antibiotic.', image: 'https://placehold.co/300x300.png/FFCC80/333?text=Ciprofloxacin' },
    { id: 24, name: 'Metronidazole 400mg', price: 45.00, description: 'Antibiotic for anaerobic bacteria.', image: 'https://placehold.co/300x300.png/FFAB91/333?text=Metronidazole' },
    { id: 25, name: 'Domperidone 10mg', price: 35.00, description: 'Anti-sickness medication.', image: 'https://placehold.co/300x300.png/FF8A65/333?text=Domperidone' },
    { id: 26, name: 'Ondansetron 4mg', price: 75.00, description: 'For nausea and vomiting.', image: 'https://placehold.co/300x300.png/FF7043/333?text=Ondansetron' },
    { id: 27, name: 'Simethicone 40mg', price: 30.00, description: 'For gas and bloating.', image: 'https://placehold.co/300x300.png/F48FB1/333?text=Simethicone' },
    { id: 28, name: 'Loratadine 10mg', price: 40.00, description: 'Non-drowsy antihistamine.', image: 'https://placehold.co/300x300.png/F06292/333?text=Loratadine' },
    { id: 29, name: 'Miconazole Oral Gel', price: 90.00, description: 'For oral thrush.', image: 'https://placehold.co/300x300.png/CE93D8/333?text=Miconazole' },
    { id: 30, name: 'Diclofenac Gel', price: 110.00, description: 'Topical pain relief gel.', image: 'https://placehold.co/300x300.png/B39DDB/333?text=Diclofenac' },
];

const hospitals = [
  { id: 1, name: "Apollo Hospital, Greams Road", location: "Chennai", image: "https://placehold.co/400x250.png/E3F2FD/333?text=Apollo+Chennai" },
  { id: 2, name: "Fortis Memorial Research Institute", location: "Gurgaon", image: "https://placehold.co/400x250.png/E8F5E9/333?text=Fortis+Gurgaon" },
  { id: 3, name: "Medanta - The Medicity", location: "Gurgaon", image: "https://placehold.co/400x250.png/FCE4EC/333?text=Medanta" },
  { id: 4, name: "Indraprastha Apollo Hospital", location: "Delhi", image: "https://placehold.co/400x250.png/F3E5F5/333?text=Apollo+Delhi" },
  { id: 5, name: "Kokilaben Dhirubhai Ambani Hospital", location: "Mumbai", image: "https://placehold.co/400x250.png/E0F7FA/333?text=Kokilaben+Mumbai" },
  { id: 6, name: "Narayana Institute of Cardiac Sciences", location: "Bangalore", image: "https://placehold.co/400x250.png/FFF9C4/333?text=Narayana+Bangalore" },
  { id: 7, name: "Manipal Hospital, Old Airport Road", location: "Bangalore", image: "https://placehold.co/400x250.png/F1F8E9/333?text=Manipal+Bangalore" },
  { id: 8, name: "Lilavati Hospital and Research Centre", location: "Mumbai", image: "https://placehold.co/400x250.png/EDE7F6/333?text=Lilavati+Mumbai" },
  { id: 9, name: "Artemis Hospital", location: "Gurgaon", image: "https://placehold.co/400x250.png/E1F5FE/333?text=Artemis+Gurgaon" },
  { id: 10, name: "BLK Super Speciality Hospital", location: "Delhi", image: "https://placehold.co/400x250.png/FBE9E7/333?text=BLK+Delhi" },
  { id: 11, name: "Gleneagles Global Hospitals", location: "Chennai", image: "https://placehold.co/400x250.png/E8EAF6/333?text=Gleneagles+Chennai" },
  { id: 12, name: "Max Healthcare, Saket", location: "Delhi", image: "https://placehold.co/400x250.png/D1C4E9/333?text=Max+Saket" },
  { id: 13, name: "Continental Hospitals", location: "Hyderabad", image: "https://placehold.co/400x250.png/C5CAE9/333?text=Continental+Hyderabad" },
  { id: 14, name: "AMRI Hospitals", location: "Kolkata", image: "https://placehold.co/400x250.png/BBDEFB/333?text=AMRI+Kolkata" },
  { id: 15, name: "Ruby Hall Clinic", location: "Pune", image: "https://placehold.co/400x250.png/B3E5FC/333?text=Ruby+Hall+Pune" },
  { id: 16, name: "Jaslok Hospital", location: "Mumbai", image: "https://placehold.co/400x250.png/B2EBF2/333?text=Jaslok+Mumbai" },
  { id: 17, name: "KIMS Hospitals", location: "Hyderabad", image: "https://placehold.co/400x250.png/B2DFDB/333?text=KIMS+Hyderabad" },
  { id: 18, "name": "Sterling Hospitals", "location": "Ahmedabad", "image": "https://placehold.co/400x250.png/C8E6C9/333?text=Sterling+Ahmedabad" },
  { id: 19, "name": "Fortis Hospital, Anandapur", "location": "Kolkata", "image": "https://placehold.co/400x250.png/DCEDC8/333?text=Fortis+Kolkata" },
  { id: 20, "name": "MIOT International", "location": "Chennai", "image": "https://placehold.co/400x250.png/F0F4C3/333?text=MIOT+Chennai" }
];

// --- Database Connection ---
const db = new sqlite3.Database('./database.db', (err) => {
    if (err) {
        return console.error("Error opening database", err.message);
    }
    console.log("Connected to the SQLite database for populating data.");
});

// --- Population Logic ---
db.serialize(() => {
    // Populate doctors table
    const stmtDoctors = db.prepare(`INSERT INTO doctors (name, specialization, experience, location, clinic, consultationFees, availability, patientStories, satisfaction, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    doctors.forEach(doc => {
        stmtDoctors.run(doc.name, doc.specialization, doc.experience, doc.location, doc.clinic, doc.consultationFees, doc.availability, doc.patientStories, doc.satisfaction, doc.image);
    });
    stmtDoctors.finalize();
    console.log(`${doctors.length} doctors inserted.`);

    // Populate medical_records table
    const stmtRecords = db.prepare(`INSERT INTO medical_records (type, date, doctor) VALUES (?, ?, ?)`);
    medicalRecords.forEach(rec => {
        stmtRecords.run(rec.type, rec.date, rec.doctor);
    });
    stmtRecords.finalize();
    console.log(`${medicalRecords.length} medical records inserted.`);
    
    // Populate medicines table
    const stmtMedicines = db.prepare(`INSERT INTO medicines (name, price, description, image) VALUES (?, ?, ?, ?)`);
    medicines.forEach(med => {
        stmtMedicines.run(med.name, med.price, med.description, med.image);
    });
    stmtMedicines.finalize();
    console.log(`${medicines.length} medicines inserted.`);
    
    // Populate hospitals table
    const stmtHospitals = db.prepare(`INSERT INTO hospitals (name, location, image) VALUES (?, ?, ?)`);
    hospitals.forEach(h => {
        stmtHospitals.run(h.name, h.location, h.image);
    });
    stmtHospitals.finalize();
    console.log(`${hospitals.length} hospitals inserted.`);
});

// --- Close DB Connection ---
db.close((err) => {
    if (err) {
        return console.error(err.message);
    }
    console.log('Database connection closed. Population complete.');
});