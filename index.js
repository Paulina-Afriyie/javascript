//student grading system 

//Assignment 1


//input
let math = Number(prompt("Enter math score:"));
let english = Number(prompt("Enter english score:"));
let science = Number(prompt("Enter science score:"));

//processing
let total = math + english + science;
let average = total / 3

//detemine grade using if.... else 
    if (average >= 80) {grade = "A";
       
    }
    else if (average >= 70){grade = "B";

    }
    else if (average >= 60){grade = "C";

    }
    else if (average >= 50){grade = "D";

    }
    else {
        grade = "F"
    }
    
    //outcome
    console.log("toatal score: " + total);
    console.log("average score : " + average.toFixed(2));
    console.log("final grade: " + grade);
    
