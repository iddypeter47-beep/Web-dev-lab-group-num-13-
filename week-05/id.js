const button = document.getElementById("calcBtn");

button.addEventListener("click", calculateGrade);



function calculateGrade(){


const scoreInput =
document.getElementById("scoreInput");

const results =
document.getElementById("results");


let score = Number(scoreInput.value);



/* Validation */

if(isNaN(score) || score < 0 || score > 100){

results.innerHTML =
"<p style='color:red;'>Invalid Input! Enter a score between 0 and 100.</p>";

return;

}



/* Grade Calculation */

let grade="";
let description="";
let color="";


if(score>=70){

grade="A";

description="Excellent";

color="green";

}

else if(score>=60){

grade="B";

description="Very Good";

color="blue";

}

else if(score>=50){

grade="C";

description="Good";

color="orange";

}

else if(score>=40){

grade="D";

description="Pass";

color="brown";

}

else{

grade="F";

description="Fail";

color="red";

}



/* Display Results */

results.innerHTML =

`<h3 style="color:${color};">

Score: ${score}<br>

Grade: ${grade}<br>

${description}

</h3>`;



/* Reset */

scoreInput.value="";

scoreInput.focus();

}