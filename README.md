# ADBMS Practical – Open Source NoSQL Database (MongoDB)

## (A) Study & Installation of MongoDB

### Study of MongoDB
* **MongoDB** is an open-source, cross-platform, document-oriented **NoSQL database** developed by MongoDB Inc.
* Instead of storing data in rows and tables like relational databases (RDBMS), MongoDB stores data in flexible, JSON-like documents called **BSON (Binary JSON)**.
* **Key Components:**
  * **Database:** Container for collections (e.g., `college_db`).
  * **Collection:** Group of MongoDB documents, equivalent to a table in RDBMS (e.g., `student`).
  * **Document:** Set of key-value pairs, equivalent to a record/row in RDBMS.
* **Features:** Schema-less structure, high scalability (sharding), replication (replica sets), indexing, and rich query language.

### Installation Steps (Windows)
1. Download **MongoDB Community Server** (`.msi` installer) from the official website (`mongodb.com/try/download/community`).
2. Run the installer, choose **Complete** setup, and keep **Install MongoDB as a Service** checked.
3. Optionally install **MongoDB Compass** (GUI tool) during setup.
4. Open Command Prompt / Terminal and run `mongosh` (or `mongo`) to start the MongoDB shell.

---

## (B) MongoDB CRUD Operations on `student` Collection

### Create Database, Collection & Insert 5 Records
**Query:**
```javascript
use college_db

db.createCollection("student")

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
])
```
**Output:**
```text
switched to db college_db
{ ok: 1 }
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('675f1a2b3c4d5e6f7a8b9c01'),
    '1': ObjectId('675f1a2b3c4d5e6f7a8b9c02'),
    '2': ObjectId('675f1a2b3c4d5e6f7a8b9c03'),
    '3': ObjectId('675f1a2b3c4d5e6f7a8b9c04'),
    '4': ObjectId('675f1a2b3c4d5e6f7a8b9c05')
  }
}
```

---

### 1) Insert 1 more document in collection with additional field of `hobbies`
**Query:**
```javascript
db.student.insertOne({
  Student_Id: 6,
  Name: "Karan Joshi",
  Address: "Wakad, Pune",
  contact_no: "9876543215",
  subjects: ["ADBMS", "Python", "Data Science"],
  percentage: 81.2,
  hobbies: ["Reading", "Coding", "Photography"]
})
```
**Output:**
```text
{
  acknowledged: true,
  insertedId: ObjectId('675f1a2b3c4d5e6f7a8b9c06')
}
```

---

### 2) Display information of all students
**Query:**
```javascript
db.student.find().pretty()
```
**Output:**
```text
[
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c01'),
    Student_Id: 1,
    Name: 'Shreya Dharaskar',
    Address: 'Akurdi, Pune',
    contact_no: '9876543210',
    subjects: [ 'ADBMS', 'Python', 'DSA' ],
    percentage: 88.5
  },
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c02'),
    Student_Id: 2,
    Name: 'Neha Patil',
    Address: 'Nigdi, Pune',
    contact_no: '9876543211',
    subjects: [ 'ADBMS', 'Python', 'SEPM' ],
    percentage: 76
  },
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c03'),
    Student_Id: 3,
    Name: 'Rohan Verma',
    Address: 'Chinchwad, Pune',
    contact_no: '9876543212',
    subjects: [ 'ADBMS', 'DSA', 'Business Statistics' ],
    percentage: 65.4
  },
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c04'),
    Student_Id: 4,
    Name: 'Amit Sharma',
    Address: 'Pimpri, Pune',
    contact_no: '9876543213',
    subjects: [ 'Python', 'Data Science', 'SEPM' ],
    percentage: 72.8
  },
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c05'),
    Student_Id: 5,
    Name: 'Priya Deshmukh',
    Address: 'Ravet, Pune',
    contact_no: '9876543214',
    subjects: [ 'ADBMS', 'Data Science', 'DSA' ],
    percentage: 68
  },
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c06'),
    Student_Id: 6,
    Name: 'Karan Joshi',
    Address: 'Wakad, Pune',
    contact_no: '9876543215',
    subjects: [ 'ADBMS', 'Python', 'Data Science' ],
    percentage: 81.2,
    hobbies: [ 'Reading', 'Coding', 'Photography' ]
  }
]
```

---

### 3) Display details of students who have secured more than 70 percentage
**Query:**
```javascript
db.student.find({ percentage: { $gt: 70 } }).pretty()
```
**Output:**
```text
[
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c01'),
    Student_Id: 1,
    Name: 'Shreya Dharaskar',
    Address: 'Akurdi, Pune',
    contact_no: '9876543210',
    subjects: [ 'ADBMS', 'Python', 'DSA' ],
    percentage: 88.5
  },
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c02'),
    Student_Id: 2,
    Name: 'Neha Patil',
    Address: 'Nigdi, Pune',
    contact_no: '9876543211',
    subjects: [ 'ADBMS', 'Python', 'SEPM' ],
    percentage: 76
  },
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c04'),
    Student_Id: 4,
    Name: 'Amit Sharma',
    Address: 'Pimpri, Pune',
    contact_no: '9876543213',
    subjects: [ 'Python', 'Data Science', 'SEPM' ],
    percentage: 72.8
  },
  {
    _id: ObjectId('675f1a2b3c4d5e6f7a8b9c06'),
    Student_Id: 6,
    Name: 'Karan Joshi',
    Address: 'Wakad, Pune',
    contact_no: '9876543215',
    subjects: [ 'ADBMS', 'Python', 'Data Science' ],
    percentage: 81.2,
    hobbies: [ 'Reading', 'Coding', 'Photography' ]
  }
]
```

---

### 4) Update percentage of student whose `Student_Id` is 5
**Query:**
```javascript
db.student.updateOne(
  { Student_Id: 5 },
  { $set: { percentage: 79.5 } }
)
```
**Output:**
```text
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
```

---

### 5) Delete document of any one student from database
**Query:**
```javascript
db.student.deleteOne({ Student_Id: 3 })
```
**Output:**
```text
{
  acknowledged: true,
  deletedCount: 1
}
```

---

### 6) Demonstrate use of `save()` Method
*(The `save()` method inserts a new document if `_id` is not specified/matched, or updates/replaces the existing document if `_id` matches.)*

**Query:**
```javascript
// 1. Insert new document using save()
db.student.save({
  Student_Id: 7,
  Name: "Sneha Kulkarni",
  Address: "Baner, Pune",
  contact_no: "9876543216",
  subjects: ["ADBMS", "Python", "SEPM"],
  percentage: 84.0
})

// 2. Update existing document using save() with matching _id
db.student.save({
  _id: ObjectId("675f1a2b3c4d5e6f7a8b9c01"),
  Student_Id: 1,
  Name: "Shreya Dharaskar",
  Address: "Akurdi, Pune",
  contact_no: "9876543210",
  subjects: ["ADBMS", "Python", "DSA"],
  percentage: 91.0
})
```
**Output:**
```text
WriteResult({ "nInserted" : 1 })
WriteResult({ "nMatched" : 1, "nUpserted" : 0, "nModified" : 1 })
```
