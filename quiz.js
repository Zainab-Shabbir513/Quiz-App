const question = [
    {
        question:"What is the capital of Pakistan?",
        answer:[
            {text : "Lahore" , correct:false},
            {text : "Islamabad" , correct:true},
            {text : "Karachi" , correct:false},
            {text : "Faisalabad" , correct:false},
        ]
    },
    {
        question:"What is the National language of Pakistan?",
        answer:[
            {text : "Urdu" , correct:true},
            {text : "Punjabi" , correct:false},
            {text : "Sindhi" , correct:false},
            {text : "Balochi" , correct:false},
        ]
    },
    {
        question:"What is the National Animal of Pakistan?",
        answer:[
            {text : "Lion" , correct:false},
            {text : "Tiger" , correct:false},
            {text : "Goat" , correct:false},
            {text : "Markhor" , correct:true},
        ]
    },
    {
        question:"Who is the National Poet of Pakistan?",
        answer:[
            {text : "Mirza Galib" , correct:false},
            {text : "Joun Elia" , correct:false},
            {text : "Allama Iqbal" , correct:true},
            {text : "Akbar Allabad" , correct:false},
        ]
    },
    {
        question:"Who is the founder of Pakistan?",
        answer:[
            {text : "Quaid E Azam", correct:true},
            {text : "Allama Iqbal", correct:false},
            {text : "Sir Syed", correct:false},
            {text : "Fatima Jinnah", correct:false},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = question[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answer.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener('click', selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${question.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < question.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener('click', ()=>{
    if(currentQuestionIndex < question.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})
startQuiz();