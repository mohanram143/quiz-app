const questions = [
    {
        question: "What is the largest animal in the world?",
        answers: [
            { text: "Elepahant", correct: false},
            { text: "Blue whale", correct: true},
            { text: "giraffe", correct : false},
            { text: "shark", correct : false},
        ]
    },
    {
        question:"What is the capital of France?",
        answers: [
            { text: "paris",correct: true},
            { text: "london", correct: false},
            { text: "berlin", correct: false},
            { text: "madrid", correct: false},
        ]
    },
    {
        question: "What is the largest planet in our solar system?",
        answers: [
            { text: "earth", correct: false},
            { text: "jupiter", correct: true},
            { text: "mars", correct: false},
            { text: "venus", correct: false},
        ]
    },

    {
         question: "What is the chemical symbol for gold?",
        answers: [
            { text: "Au", correct: true},
            { text: "Ag", correct: false},
            { text: "Fe", correct: false},
            { text: "Hg", correct: false},
        ]
    }
];

let quizQuestion = document.getElementById("quizQuestion");
let optionBtns = document.getElementById("answerBtn") ;
let nextBtn = document.getElementById("nextBtn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextBtn.innerHTML = "NEXT";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    quizQuestion.innerHTML = questionNo + ". " + currentQuestion.question;
    
   //display all answers,options
    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button")
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerBtn.appendChild(button);

        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer)
                

    })
}
function resetState(){
    nextBtn.style.display =  "none"
    while (optionBtns.firstChild)
        {
        optionBtns.removeChild(optionBtns.firstChild)
    }
}
function selectAnswer(e){
    let selectedAnswer =  e.target;
    let isCorrect = selectedAnswer.dataset.correct  === "true";
    if(isCorrect){
        selectedAnswer.classList.add("correct");
        score++;
    }
    else{
        selectedAnswer.classList.add("incorrect");
    }

    Array.from(optionBtns.children).forEach(button =>{
    if(button.dataset.correct === "true"  ){
        button.classList.add("correct");
    }
    button.disabled = true;

});
nextBtn.style.display = "block"

}
function showScore(){
    resetState();
    quizQuestion.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextBtn.innerHTML = "Play Again";
    nextBtn.style.display = "block";

}


function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}



nextBtn.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }

})





startQuiz();