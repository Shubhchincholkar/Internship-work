console.log("<-- Student Result CalCulator -->");

let sub1;
let sub2;
let sub3;

let showvalue = () => {
  let fullname = document.getElementById("fullname").value;
  console.log(`Name of a Candidate :${fullname}`);
};
let sub1marks = () => {
  sub1 = Number(document.getElementById("sub1").value);
  console.log(`Subject 1 Marks : ${Number(sub1)}`);
};

let sub2marks = () => {
  sub2 = Number(document.getElementById("sub2").value);
  console.log(`Subject 2 Marks : ${sub2}`);
};

let sub3marks = () => {
  sub3 = Number(document.getElementById("sub3").value);
  console.log(`Subject 3 Marks : ${sub3}`);
};

let claculate = () => {
  sub1 = Number(document.getElementById("sub1").value);
  sub2 = Number(document.getElementById("sub2").value);
  sub3 = Number(document.getElementById("sub3").value);

  let total = sub1 + sub2 + sub3;

  let percentage = (total / 300) * 100;

  let grade;
  if (percentage >= 90) {
    grade = "A+";
  } else if (percentage >= 75) {
    grade = "A";
  } else if (percentage >= 60) {
    grade = "B";
  } else if (percentage >= 40) {
    grade = "C";
  } else {
    grade = "F";
  }

  let result;
  if (percentage >= 40) {
    result = "PASS";
  } else {
    result = "FAIL";
  }

  //  Chaning value from frontend using DOM

  let percentcircle = document.getElementById("percentage-circle");
  percentcircle.textContent = `${percentage.toFixed(2)}`;

  let totalmarks = document.getElementById("total-marks");
  totalmarks.textContent = `${total}`;

  let per = document.getElementById("percentage");
  per.textContent = `${percentage.toFixed(2)}`;

  let gra = document.getElementById("grade");
  gra.textContent = `${grade}`;

  let res = document.getElementById("result");
  res.textContent = `${result}`;

  let gradebutton = document.getElementById("grade-btn");
  gradebutton.textContent = `Grade : ${grade}`;

  let circle = document.getElementById("circle");
  circle.style.transition = "1.5s";
  circle.style.boxShadow = `0 0 40px rgba(255, 178, 71, 0.773),
    inset 0 0 25px rgba(255, 255, 255, 0.05)`;

  console.log("Total:", total);
  console.log("Percentage:", percentage.toFixed(2));
  console.log("Grade:", grade);
  console.log("Result:", result);
  console.log("----------------------------------");
};

function resetResult() {
  document.getElementById("fullname").value = "";
  document.getElementById("sub1").value = "";
  document.getElementById("sub2").value = "";
  document.getElementById("sub3").value = "";

  sub1 = 0;
  sub2 = 0;
  sub3 = 0;

  document.querySelector(".circle h2").innerHTML = "00.00";

  let spans = document.querySelectorAll(".ana-div span");

  spans[0].innerHTML = "--"; // total
  spans[1].innerHTML = "--%"; // percentage
  spans[2].innerHTML = "--"; // grade
  spans[3].innerHTML = "--"; // result

  document.querySelector(".grade span").innerHTML = "Grade";
  console.log("Reset Done");
}
