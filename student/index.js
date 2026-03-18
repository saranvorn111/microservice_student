const express = require("express");
const app = express();

app.use(express.json());

let students = [
  { id: 1, name: "Saran", age: 20 },
  { id: 2, name: "Dara", age: 22 },
];

// ✅ GET
app.get("/students", (req, res) => {
  res.json({
    message: "Get all students",
    data: students,
  });
});

// ✅ POST
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age,
  };

  students.push(newStudent);

  res.json({
    message: "Student created",
    data: newStudent,
  });
});

// ✅ PUT
app.put("/students", (req, res) => {
  const student = students.find((s) => s.id === req.body.id);

  if (!student) {
    return res.json({ message: "Student not found" });
  }

  student.name = req.body.name ?? student.name;
  student.age = req.body.age ?? student.age;

  res.json({
    message: "Student updated",
    data: student,
  });
});

// ✅ DELETE
app.delete("/students", (req, res) => {
  const index = students.findIndex((s) => s.id === req.body.id);

  if (index === -1) {
    return res.json({ message: "Student not found" });
  }

  const deleted = students.splice(index, 1);

  res.json({
    message: "Student deleted",
    data: deleted[0],
  });
});

// ✅ PORT
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
