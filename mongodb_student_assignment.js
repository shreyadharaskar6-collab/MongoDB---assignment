// ============================================================================
// ADBMS Practical: MongoDB NoSQL Database Operations
// Student: Shreya Dharaskar | Roll No: 191 | Class: FYMCA (C)
// ============================================================================

// (A) Study & Installation of MongoDB (Reference Steps)
// 1. Download MongoDB Community Server (.msi for Windows) from mongodb.com
// 2. Run installer -> Complete setup -> Install MongoDB Compass (optional)
// 3. Open Command Prompt / Terminal and start MongoDB Shell: mongosh (or mongo)

// ----------------------------------------------------------------------------
// (B) Create database in MongoDB, create collection 'student',
//     and insert 5 records with fields:
//     (Student_Id, Name, Address, contact_no, subjects, percentage)
// ----------------------------------------------------------------------------

// Switch to / Create Database
use college_db;

// Create Collection named 'student'
db.createCollection("student");

// Insert 5 student records
db.student.insertMany([
  {
    Student_Id: 1,
    Name: "Shreya Dharaskar",
    Address: "Akurdi, Pune",
    contact_no: "9876543210",
    subjects: ["ADBMS", "Python", "DSA"],
    percentage: 88.5
  },
  {
    Student_Id: 2,
    Name: "Neha Patil",
    Address: "Nigdi, Pune",
    contact_no: "9876543211",
    subjects: ["ADBMS", "Python", "SEPM"],
    percentage: 76.0
  },
  {
    Student_Id: 3,
    Name: "Rohan Verma",
    Address: "Chinchwad, Pune",
    contact_no: "9876543212",
    subjects: ["ADBMS", "DSA", "Business Statistics"],
    percentage: 65.4
  },
  {
    Student_Id: 4,
    Name: "Amit Sharma",
    Address: "Pimpri, Pune",
    contact_no: "9876543213",
    subjects: ["Python", "Data Science", "SEPM"],
    percentage: 72.8
  },
  {
    Student_Id: 5,
    Name: "Priya Deshmukh",
    Address: "Ravet, Pune",
    contact_no: "9876543214",
    subjects: ["ADBMS", "Data Science", "DSA"],
    percentage: 68.0
  }
]);

// ----------------------------------------------------------------------------
// 1) Insert 1 more document in collection with additional field of 'hobbies'
// ----------------------------------------------------------------------------
db.student.insertOne({
  Student_Id: 6,
  Name: "Karan Joshi",
  Address: "Wakad, Pune",
  contact_no: "9876543215",
  subjects: ["ADBMS", "Python", "Data Science"],
  percentage: 81.2,
  hobbies: ["Reading", "Coding", "Photography"]
});

// ----------------------------------------------------------------------------
// 2) Display information of all students
// ----------------------------------------------------------------------------
db.student.find().pretty();

// ----------------------------------------------------------------------------
// 3) Display details of students who have secured more than 70 percentage
// ----------------------------------------------------------------------------
db.student.find({ percentage: { $gt: 70 } }).pretty();

// ----------------------------------------------------------------------------
// 4) Update percentage of student whose Student_Id is 5
// ----------------------------------------------------------------------------
db.student.updateOne(
  { Student_Id: 5 },
  { $set: { percentage: 79.5 } }
);

// Verify update
db.student.find({ Student_Id: 5 }).pretty();

// ----------------------------------------------------------------------------
// 5) Delete document of any one student from database
// ----------------------------------------------------------------------------
db.student.deleteOne({ Student_Id: 3 });

// Verify deletion
db.student.find().pretty();

// ----------------------------------------------------------------------------
// 6) Demonstrate use of save() Method
// Note: save() inserts a new document if _id is not specified/matched,
//       or replaces/updates the existing document if _id matches.
// ----------------------------------------------------------------------------

// Case 1: Using save() without _id -> Inserts a new document
db.student.save({
  Student_Id: 7,
  Name: "Sneha Kulkarni",
  Address: "Baner, Pune",
  contact_no: "9876543216",
  subjects: ["ADBMS", "Python", "SEPM"],
  percentage: 84.0
});

// Case 2: Using save() with an existing _id -> Updates/Replaces that document
db.student.save({
  _id: ObjectId("675f1a2b3c4d5e6f7a8b9c01"),
  Student_Id: 1,
  Name: "Shreya Dharaskar",
  Address: "Akurdi, Pune",
  contact_no: "9876543210",
  subjects: ["ADBMS", "Python", "DSA"],
  percentage: 91.0
});
