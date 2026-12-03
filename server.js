const express = require('express');
const app = express();
const PORT = 3000;

function studentAverage(student) {
    let arr = Object.values(student.marks);
    if (arr.length === 0) return 0;

    let sum = 0.0;
    for (let i = 0; i < arr.length; i++) {
        const element = arr[i];
        
        sum += element;
    }

    return (sum / arr.length);
}

function classAverage(students) {
    if (students.length === 0) return 0;

    let sum = 0.0;
    for (let index = 0; index < students.length; index++) {
        const element = students[index];
        
        sum += studentAverage(element);
    }

    return (sum / students.length);
}

const students = [
 { id: 1, name: "Aarav", branch: "CSE",
 marks: { maths: 88, physics: 76, programming: 92 },
 hobbies: ["chess", "cycling"] },
 { id: 2, name: "Diya", branch: "ECE",
 marks: { maths: 72, physics: 81, programming: 65 },
 hobbies: ["painting", "reading"] },
 { id: 3, name: "Rohan", branch: "CSE",
 marks: { maths: 55, physics: 48, programming: 70 },
 hobbies: ["football", "gaming"] },
 { id: 4, name: "Sneha", branch: "MECH",
 marks: { maths: 91, physics: 84, programming: 78 },
 hobbies: ["badminton", "music"] },
 { id: 5, name: "Karthik", branch: "ECE",
 marks: { maths: 67, physics: 59, programming: 74 },
 hobbies: ["photography"] },
 { id: 6, name: "Meera", branch: "CSE",
 marks: { maths: 95, physics: 89, programming: 97 },
 hobbies: ["coding", "trekking", "reading"] },
 { id: 7, name: "Vikram", branch: "MECH",
 marks: { maths: 45, physics: 62, programming: 51 },
 hobbies: ["cricket", "gaming"] },
 { id: 8, name: "Ananya", branch: "META",
 marks: { maths: 78, physics: 85, programming: 69 },
 hobbies: ["dancing", "baking"] },
 { id: 9, name: "Imran", branch: "ECE",
 marks: { maths: 83, physics: 70, programming: 88 },
 hobbies: ["guitar", "cycling"] },
 { id: 10, name: "Tanvi", branch: "META",
 marks: { maths: 60, physics: 0, programming: 72 },
 hobbies: [] },
];

app.get('/students', (req, res) =>  {
    let avgs = [];
    const branch = req.query.branch;

    if (branch) {
        branchwise = students.filter(student => student.branch === branch);
        res.json(branchwise);
        return;
    }

    for (let index = 0; index < students.length; index++) {
        const element = students[index];
        avgs.push({ name: element.name, average: Number(studentAverage(element).toFixed(2)) });
    }

    res.json(avgs);
});

app.get('/students/top', (req, res) => {  //got TypeError
    let id = 1;
    let avg = studentAverage(students[id-1]);

    for (let index = 1; index < students.length; index++) {
        const element = students[index];
        
        if (studentAverage(element) > avg) {
            id = index+1;
            avg = studentAverage(students[index]);
        }
    }

    res.json({
        name: students[id-1].name,
        average: Number(studentAverage(students[id-1]).toFixed(2))
    });
});

app.get('/students/:id', (req, res) => {
    const id = req.params.id;

    if (id >= 1 && id <= students.length) {
        res.json({ name: students[id-1].name, average: Number(studentAverage(students[id-1]).toFixed(2)) });
        return;
    }

    res.json('404 student id not found');
});

app.get('/stats', (req, res) => {
    res.json({ classAverage: Number(classAverage(students).toFixed(2))});
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const test = { name: "Test", marks: { maths: 90, physics: 80, programming: 70, chemistry: 45 } };
console.log(studentAverage(test));

const small = [
 { name: "A", marks: { maths: 90, physics: 80, programming: 70 } },
 { name: "B", marks: { maths: 60, physics: 60, programming: 60 } },
];
console.log(classAverage(small));
