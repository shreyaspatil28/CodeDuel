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

const test = { name: "Test", marks: { maths: 90, physics: 80, programming: 70, chemistry: 45 } };
console.log(studentAverage(test));

const small = [
 { name: "A", marks: { maths: 90, physics: 80, programming: 70 } },
 { name: "B", marks: { maths: 60, physics: 60, programming: 60 } },
];
console.log(classAverage(small));
