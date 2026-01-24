const students = [
    { name: "shrestha", score: 45 },
    { name: "sanjeev", score: 47 },
    { name: "rohit", score: 53 }
];

const passed = students.filter(student => student.score >= 50);

console.log("original", students);
console.log("passed", passed);