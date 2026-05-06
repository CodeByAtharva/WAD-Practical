const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/college");

// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    course: String,
    marks: Number
});

const Student = mongoose.model("Student", studentSchema);


// ---------------- GET API ----------------
// Get all students
app.get('/students', async (req, res) => {
    let data = await Student.find();
    res.send(data);
});


// ---------------- PUT API ----------------
app.put('/students/:id', async (req, res) => {
    let id = parseInt(req.params.id);

    let student = await Student.findOne({ id: id });

    if (!student) {
        return res.send("Student not found");
    }

    // Example update (visible change)
    student.marks = student.marks + 5;   // increment marks
    student.name = student.name + " Updated";

    await student.save();

    res.send({
        message: "Student updated successfully",
        updatedData: student
    });

    console.log(`Updated student with id ${id}`);
});


app.post('/students', async (req, res) => {

    // find last id
    let last = await Student.findOne().sort({ id: -1 });

    let newId = last ? last.id + 1 : 1;

    let newStudent = new Student({
        id: 4,
        name: "New Student",
        course: "IT",
        marks: 75
    });

    await newStudent.save();

    res.send({
        message: "Student added successfully",
        data: newStudent
    });
});


app.delete('/students/:id', async (req, res) => {

    let id = parseInt(req.params.id);

    let deleted = await Student.findOneAndDelete({ id: id });

    if (!deleted) {
        return res.send("Student not found");
    }

    res.send({
        message: "Student deleted successfully",
        deletedData: deleted
    });
});









// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});