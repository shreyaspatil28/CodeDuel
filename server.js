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
    { name: "Aarav", marks: { maths: 85, physics: 86, chemistry: 85 } },
    { name: "Diya", marks: { maths: 70, physics: 73, chemistry: 75 } },
    { name: "Rohan", marks: { maths: 55, physics: 58, chemistry: 60 } },
    { name: "Sneha", marks: { maths: 84, physics: 85, chemistry: 84 } },
    { name: "Karthik", marks: { maths: 65, physics: 67, chemistry: 68 } },
    { name: "Meera", marks: { maths: 93, physics: 94, chemistry: 94 } },
    { name: "Vikram", marks: { maths: 50, physics: 53, chemistry: 55 } },
    { name: "Ananya", marks: { maths: 76, physics: 78, chemistry: 78 } },
    { name: "Imran", marks: { maths: 80, physics: 81, chemistry: 80 } },
    { name: "Tanvi", marks: { maths: 42, physics: 44, chemistry: 46 } }
];

app.get('/students', (req, res) =>  {
    let avgs = [];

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

//'top' will be read as id if /students/top is below /students/:id so we put specific routes above dynamic routes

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
