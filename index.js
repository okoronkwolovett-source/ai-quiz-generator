console.log("java script is working");

const examForm = document.getElementById('examForm');
const nameInput = document.getElementById("name");
const subjectInput = document.getElementById("subject");
const gradeInput = document.getElementById("grade");
const regInput = document.getElementById("regin");

examForm.onsubmit = (e) => {
    console.log("Generating exam...");
    e.preventDefault();
    const name = nameInput.value.trim();
    const subject = subjectInput.value.trim();
    const grade = gradeInput.value.trim();
    const reg = regInput.value.trim();

    if (name === "" || subject === "" || grade === "" || reg === "") {
        alert("Please fill in all fields.");
        return;
    }
    

     console.log("About to open exam.html");
    console.log("Redirecting...")
    console.log("grade:", grade);
    console.log("reg:", reg);
    console.log("name:", name);
    console.log("subject:", subject);
    console.log("reg:", reg);
    console.log("grade:", grade);
    

    const gradecodes = {
        "PRIMARY 1": "P1",
        "PRIMARY 2": "P2",
        "PRIMARY 3": "P3",
        "PRIMARY 4": "P4",
        "PRIMARY 5": "P5",
        "JSS 1": "JSS1",
        "JSS 2": "JSS2",
        "JSS 3": "JSS3",
        "SSS 1": "SSS1",
        "SSS 2": "SSS2",
        "SSS 3": "SSS3"
    }
  const gradeCode = gradecodes[grade];

  const validStudents = []

  console.log("grade code:", gradeCode);

for (let i = 1; i <= 30; i++) {
    validStudents.push(`MMS/${gradeCode}/2026/${String(i).padStart(3, '0')}`);

}

const regError = document.getElementById("regError");
if (!validStudents.includes(reg)) {
    regInput.classList.add("border-red-500");
    regError.textContent = "Invalid registration number .";
    return;
}

regInput.classList.remove("border-red-500");
regError.textContent = "";

 localStorage.setItem("studentName", name);
    localStorage.setItem("studentSubject", subject);
    localStorage.setItem("studentGrade", grade);
    localStorage.setItem("studentReg", reg);
  
    console.log("validation passed")
    window.location.href = "exam.html";
};



