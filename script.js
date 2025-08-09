(function() {
            let num1 = 5, num2 = 7;
            let sum = num1 + num2;
            alert(num1+"+"+num2+"="+sum); 
        })();
//===================================================================    
let a1 = ["Apple", "Banana", "Orange"];

console.log("for...in:");
for (let index in a1) {
    console.log(index, a1[index]);
}

console.log("for...of:");
for (let value of a1) {
    console.log(value);
}

console.log("forEach:");
a1.forEach((value, index) => {
    console.log(index, value);
});

//===================================================================
let a2=["Mango","Grapes"];
let a3 = [...a1, ...a2];
console.log(a3);
let a4 = [...a1];
console.log(a4);
let a5 = ["Strawberry", ...a3];
console.log(a5)
//===================================================================
class Student {
    constructor(name, university, faculty, grade) {
        this.name = name;
        this.university = university;
        this.faculty = faculty;
        this.grade = grade;
    }
    print() {
        console.log(`${this.name} is a student in faculty of ${this.faculty} in university ${this.university} with grade ${this.grade}`);
    }
}

let s1 = new Student("Raneem", "Alex University", "Faculty of Science", "B+");
s1.print();

//===================================================================
function* tipsGenerator() {
    let tips = [
        "Take breaks while studying.",
        "Stay hydrated.",
        "Practice coding daily.",
        "Read documentation.",
        "Write clean code.",
        "Test your code often.",
        "Use version control.",
        "Ask questions.",
        "Help others learn.",
        "Keep learning new things."
    ];
    let i = 0;
    while (true) {
        yield tips[i % tips.length];
        i++;
    }
}

let gen = tipsGenerator();

//===================================================================
document.getElementById("showAllTips").onclick = () => {
    let tempGen = tipsGenerator();
    let text = "";
    for (let tip of Array.from({ length: 10 }, () => tempGen.next().value)) {
        text += tip + "<br>";
    }
    document.getElementById("tipBox").innerHTML = text;
};

//===================================================================
document.getElementById("startTips").onclick = () => {
    setInterval(() => {
        document.getElementById("tipBox").innerHTML = gen.next().value;
    }, 3000);
};
    