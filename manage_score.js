
const passStudent = new Array();
const scoreAbove = new Array();

const student_info = [
    {name: "Val", age: 21, class: "SS1", score: 45, attendance: true},
    {name: "Max", age: 21, class: "SS1", score: 78, attendance: true},
    {name: "Mac", age: 21, class: "SS1", score: 92, attendance: true},
    {name: "val", age: 21, class: "SS1", score: 56, attendance: true},
    {name: "val", age: 21, class: "SS1", score: 34, attendance: true},
    {name: "val", age: 21, class: "SS1", score: 88, attendance: true},
    {name: "val", age: 21, class: "SS1", score: 67, attendance: true},
    {name: "val", age: 21, class: "SS1", score: 73, attendance: true},
    {name: "val", age: 21, class: "SS1", score: 49, attendance: true},
    {name: "val", age: 21, class: "SS1", score: 95, attendance: true},
]

function displayStudentInfo(array) {
    array.forEach(student => { console.log(student.name, student.score)});
};

function gradingScore (array) {
    array.forEach((student) => {
        if (student.score >= 80) {
            scoreAbove.push(student.score)
        };

        if (student.score >= 50 && student.score <= 100) {
            passStudent.push(student.name)
            console.log("Pass");
        } else if (student.score < 50) {
            console.log("Fail")
        } else {
            console.log("Invaild Score");
        }
    });
};

function totalScore(array) {
   sum = array.reduce((total, student) => total + student.score, 0)
   console.log(sum)
   return sum
};

function averageScore(){
    score = totalScore(student_info)
    numStudent = student_info.length
    average = score / numStudent
    console.log(average);
}
// displayStudentInfo(student_info);
gradingScore(student_info);
console.log(passStudent);
console.log(scoreAbove);

totalScore(student_info)
averageScore()
