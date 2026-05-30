const nameInput   = document.getElementById("studentName");
const markInput   = document.getElementById("studentMark");
const submitBtn   = document.getElementById("submitBtn");
const resultArea  = document.getElementById("resultArea");
const studentList = document.getElementById("studentList");

submitBtn.addEventListener("click", checkGrade); 

function checkGrade() {
    const name = nameInput.value.trim();
    const mark = parseFloat(markInput.value);
    if (name === ""){
        resultArea.className = "fail";
        resultArea.textContent = "Please enter a name.";
        return;
    }

    if (isNaN(mark) || mark < 0 || mark > 100) {
        resultArea.className = "fail";
        resultArea.textContent = "Please enter a valid mark between 0 and 100.";
        return;
    }

    let grade;
    let result;

    if (mark >= 80 && mark <= 100) {
        result = "PASS";
        grade = "Distinction";
    }else if (mark >= 65 && mark < 79){
        result = "PASS";
        grade = "Merit";

    } else if (mark >= 50 && mark < 64){
        result = "PASS";
        grade = "Pass";
    } else {
        result = "FAIL";
        grade = "Fail";
    }
    resultArea.textContent = name + " — " + result + " (" + grade + ") with a mark of " + mark;

    let listItem = document.createElement("li");
    listItem.textContent = name + " — " + result + " (" + grade + ") with a mark of " + mark;
    studentList.appendChild(listItem);


    nameInput.value = "";
    markInput.value = "";
}
   