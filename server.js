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

const test = { name: "Test", marks: { maths: 90, physics: 80, programming: 70, chemistry: 45 } };
console.log(studentAverage(test));