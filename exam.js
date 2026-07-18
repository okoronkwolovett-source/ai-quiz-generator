const examContainer = document.getElementById("examContainer")
const submitForm = document.getElementById("submitBtn")
document.getElementById("studentName").textContent = localStorage.getItem("studentName");
document.getElementById("studentReg").textContent = localStorage.getItem("studentReg");
document.getElementById("studentGrade").textContent = localStorage.getItem("studentGrade");
document.getElementById("studentSubject").textContent = localStorage.getItem("studentSubject");
document.getElementById("timerDisplay").textContent = localStorage.getItem("studentTimer");

const baseUrl = "https://openrouter.ai/api/v1/chat/completions";

const timerDisplay = document.getElementById("timerDisplay");
const timerInterval = setInterval(() => {
    const hours = Math.floor(timer / 3600);
    const minutes = Math.floor((timer % 3600) / 60);
    const seconds = timer % 60;
    timerDisplay.textContent = `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timer--;

    if (timer < 0) {
        clearInterval(timerInterval);
        alert("Time's up! The exam will be submitted automatically.");

        timerDisplay.textContent = "0:00";
        // Here you can add code to submit the exam automatically if needed
    }
}, 1000); // Update every second (1000 milliseconds)

let questions = [];
let currentQuestion = 0;
let studentAnswers = [];
let timer = 90 * 60; // 1hour 30 minutes in seconds

async function generateExam() {
    const studentGrade = localStorage.getItem("studentGrade");
    const studentSubject = localStorage.getItem("studentSubject");

    examContainer.innerHTML = "<p>Generating quiz questions...</p>";


    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
            Authorization: "Bearer YOUR_API_KEY",
            'HTTP-Referer': '<YOUR_SITE_URL>', // Optional. Site URL for rankings on openrouter.ai.
            'X-OpenRouter-Title': '<YOUR_SITE_NAME>', // Optional. Site title for rankings on openrouter.ai.
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: 'openai/gpt-4o-mini',
            messages: [
                {
                    role: 'user',
                    content: `content: Generate 10 multiple choice questions for a ${studentGrade} student on ${studentSubject}.

Return ONLY valid JSON.
Do NOT wrap the JSON in markdown.
Do NOT use \`\`\`json or \`\`\`.
The response must start with {
and end with }.

Format:
{
  "questions": [
    {
      "question": "...",
      "options": ["A","B","C","D"],
      "answer": "..."
    }
  ]
}`,
                },
            ],
        }),
    });

    
    const data = await response.json(); {
        console.log(data);

        if (!response.ok) {
            alert(data.error?.message || "failed to generate exam questions.");
            return
        }

        const content = data.choices[0].message.content;

        const cleanContent = content
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        console.log(cleanContent);

        const exam = JSON.parse(cleanContent);

        questions = exam.questions;
        console.log(exam);
        console.log(questions);
        console.log(questions.length)
        showQuestion();
        const q = questions[currentQuestion];
        const questionText = document.createElement("div");
        questionText.innerHTML = `<h3>${q.question}</h3>  <button>${q.options[0]}</button>
        <button>${q.options[1]}</button>
        <button>${q.options[2]}</button>
        <button>${q.options[3]}</button>`;

        examContainer.innerHTML = "";
        examContainer.appendChild(questionText);
    }

    function showQuestion() {

        const q = questions[currentQuestion];

        document.getElementById("questionNumber").textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        document.getElementById("questionText").textContent =
            q.question;

        const options = document.getElementById("optionsContainer");

        options.innerHTML = "";

        q.options.forEach(option => {

            const btn = document.createElement("button");

            btn.className =
                "w-full text-left border p-3 rounded hover:bg-blue-100";

            btn.textContent = option;

            btn.onclick = () => chooseAnswer(option);

            options.appendChild(btn);

        });

        buildQuestionNumbers();
    }





       const q = questions[currentQuestion];

        document.getElementById("questionNumber").textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        document.getElementById("questionText").textContent =
      console.log("Questions:", questions);
      console.log("Current Question", currentQuestion)
      console.log("Current q:", q)
        const options = document.getElementById("optionsContainer");

        options.innerHTML = "";

    q.options.forEach(option => {

        const btn = document.createElement("button");

        btn.className =
            "w-full text-left border p-3 rounded hover:bg-blue-100";

        btn.textContent = option;

        btn.onclick = () => chooseAnswer(option);

        options.appendChild(btn);

    });

    buildQuestionNumbers();


    function chooseAnswer(selectedOption) {
        studentAnswers[currentQuestion] = selectedOption;
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            showQuestion();
        } else {
            alert("You have completed the exam!");
            // Here you can add code to handle the completion of the exam, e.g., submit answers to a server
        }
    }


    document.getElementById("prevBtn").addEventListener("click", () => {
        if (currentQuestion > 0) {
            currentQuestion--;
            showQuestion();
        }
    });

    document.getElementById("nextBtn").addEventListener("click", () => {
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            showQuestion();
        }
    });

    function buildQuestionNumbers() {

        const nav = document.getElementById("questionNav");

        nav.innerHTML = "";

        questions.forEach((q, index) => {

            const box = document.createElement("button");

            box.textContent = index + 1;

            box.className =
                "border rounded p-5";

            if (studentAnswers[index]) {

                box.classList.add("bg-green-500", "text-white");

            }

            if (index === currentQuestion) {

                box.classList.add("bg-blue-600", "text-white");

            }

            box.onclick = () => {

                currentQuestion = index;

                showQuestion();

            };

            nav.appendChild(box);

        });

        async function generateExam(params) {
            console.log("Generating button clicked")
        }
    }

    submitForm.onsubmit = (e) => {
     console.log("submitted")
     e.preventDefault();  
     
     const submit = submitForm.Value.trim()
     } 


}
