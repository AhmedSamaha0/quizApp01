// Side Bar
let sideBarBtn = document.querySelector(".icon-side-bar");
let sideBar = document.querySelector(".side-bar");
let questionBox = document.querySelector(".question-box");
let detilas = document.querySelector(".detilas");

sideBarBtn.onclick = function(){

    if(sideBar.classList.toggle("side-bar-on")){

            sideBarBtn.classList.toggle("side-bar-on");

    } else {

        sideBarBtn.style.display = "none";
        sideBarBtn.classList.toggle("side-bar-on");
        setTimeout(function(){

            sideBarBtn.style.display = "block";

        }, 225);

    }

}
// End Side Bar

// Start Choose Quiz
let quizes = document.querySelector(".quizes");
let quizCategory = document.querySelector(".quiz-category");
let quizNumber = "";

chooseQuiz();

// End Choose Quiz

// Varibles For Quiz
let quizContainer = document.querySelector(".quiz-container");
let question = document.querySelector(".quiz-container .question-box p");
let chooses = document.querySelectorAll(".quiz-container .question-box ul li p");
let countQ = document.querySelector(".quiz-container .detilas .count-question span");
let timer = document.querySelector(".quiz-container .detilas .timer span");
let nextBtn = document.getElementById("btn");
let bullets = document.querySelector(".quiz-container .bullets");
let finalResult = document.querySelector(".result");
let rightAnswersSpan = document.querySelector(".result .right-answer span");
let wrongAnswersSpan = document.querySelector(".result .wrong-answer span");
let total = document.querySelector(".result .total span");
let seconds = 60;
let stopQuestion = 0;
let idx = 0;
let stopInterValue = [];
let answer = "";
let correctAnswer = "";
let rightAnswers = 0;
let wrongAnswers = 0;
let result = 0;
//Functions


// Function To Choose Quiz 
function chooseQuiz(){
    quizes.onclick = function(e){

    if(e.target.classList.contains("btn")){

        quizNumber = e.target.id;
        quizCategory.style.display = "none";
        quizContainer.style.display = "grid";
        startQuiz();
    }

}
}

// Function To Start Quiz
function startQuiz(){
    // Fetch Questions
    let quiz = fetch(`json/quiz${quizNumber}.json`)
    .then(reponse => reponse.json())
    .then(repos => {

        repos = randomQuestions(repos);
        creaeBullet(repos);
        showQuestionStep(repos, idx);
        
    });
    function showQuestionStep(repos, i){
        if(repos.length <= i){
            quizContainer.style.display = "none";
            finalResult.style.display = "flex";
            totalResult();
            return;
        }
        
            bullets.children[i].classList.add("pressed");
            let time = 0;
            setTimeout(function(){
            
            removeActive(chooses);
            countQ.innerHTML = `${i+1}/${repos.length}`;
            countTimer();
            showQuestion(repos[i]);
    
            let stopdownCount = setTimeout(function(){
    
                bullets.children[i].classList.add("finished");
                bullets.children[i].classList.remove("pressed");
                seconds = 1;
                checkAnswer();
                countIntervel(seconds, stopInterValue[i]);
                idx++;
                showQuestionStep(repos, idx);
            }, 60000);
    
            nextBtn.onclick = function(){

                bullets.children[i].classList.add("finished");
                bullets.children[i].classList.remove("pressed");
                clearTimeout(stopdownCount);
                seconds = 1;
                setTimeout(function(){
                checkAnswer();
                console.log(stopInterValue[i]);
                countIntervel(seconds, stopInterValue[i]);
                idx++;
                showQuestionStep(repos, idx);
                
            }, 0);

            }
            
        }, time);
        
        time += 60000;
        };
    }


// Count The Time
function countTimer(){

    seconds = 60;
    timer.innerHTML = `60s`;
    document.querySelector(".quiz-container .detilas .timer").style.backgroundColor = "#259073";
    
    stopInterValue.push(setInterval(function(){
        
        seconds--;
        timer.innerHTML = `${seconds}s`;
        countIntervel(seconds, stop);
        
    },1000));
    
}

// Function To Count 60 Seconds
function countIntervel(secs, stopInterVal = 0){
    
    if(secs === 30){
        
        document.querySelector(".quiz-container .detilas .timer").style.backgroundColor = "#ffc107";
        
    } else if(secs === 10){
        
        document.querySelector(".quiz-container .detilas .timer").style.backgroundColor = "#bb2124";
        
    } else if(secs === 1){
        
        
        clearInterval(stopInterVal);
        
    }
}

// Function To Display Question
function showQuestion(repoQuestion = {}){

    question.innerHTML = `${idx+1}- ${repoQuestion.question}`;
    correctAnswer = `${repoQuestion.ans}`;
    let randomNumbers = randomChooses();
    for(let i = 0; i < 4; i++){

        chooses[i].innerHTML = "";
        chooses[i].append(repoQuestion.anss[randomNumbers[i]]);

    }
}

makeActive(chooses);

// Function To Make Choose Active and Select Ans
function makeActive(choosesActive = []){

    choosesActive.forEach(choose => {

        choose.onclick = function(){

            answer = choose.textContent; // Select Answer
            removeActive(choosesActive);
            choose.classList.add("active");

        }

    });
}

// Function To Remove All Class Has Active
function removeActive(choosesRemove = []){

    choosesRemove.forEach(removeActive => {

        removeActive.classList.remove("active");

    });

}

// Function To Check Answer
function checkAnswer(){

    if(answer === correctAnswer)
        rightAnswers++;
    else
        wrongAnswers++;
}


function totalResult(){

    let txtRightAnswer = document.createTextNode(rightAnswers);
    let txtWrongAnswer = document.createTextNode(wrongAnswers);
    rightAnswersSpan.appendChild(txtRightAnswer);
    wrongAnswersSpan.appendChild(txtWrongAnswer);
    let calcTotal = ((rightAnswers*100)/idx).toFixed(2);
    let txtTotal = document.createTextNode(calcTotal);
    total.appendChild(txtTotal);

}

// Function To Create Bullet 

function creaeBullet(questionCount = []){
    for(let i = 0; i < questionCount.length; i++){

        let bullet = document.createElement("span");
        let bulletTxt = null;
        if(questionCount[i].question.length >= 20){
            bulletTxt = document.createTextNode( `${i+1}- ` + questionCount[i].question.slice(0, 21) + "...");
        } else {
            bulletTxt = document.createTextNode(questionCount[i].question);
        }
        bullet.appendChild(bulletTxt);
        bullet.className = "bullet";
        bullets.appendChild(bullet);

    }
}

// Function To Make Random Questions
function randomQuestions(reposQuestions = []){
    let data = [];
    let questionCount = 10;
    let freq = [];
    freq.length = 30;
    freq.fill(true);

    while(questionCount){

        let randomNumber = parseInt(Math.random()*30);
        if(freq[randomNumber]){

            data.push(reposQuestions[randomNumber]);
            freq[randomNumber] = false;
            questionCount--;

        }

    }
    return data;
}

// Function To Make Choose Random
function randomChooses(){
    let freq = [];
    freq.length = 4;
    freq.fill(true);
    let countChoose = 4;
    let randomNumbers = [];
    
    while(countChoose){
        
        let randomNumber =  parseInt(Math.random()*4);

        if(freq[randomNumber]){

            randomNumbers.push(randomNumber);
            freq[randomNumber] = false;
            countChoose--;
        }

    }
    return randomNumbers;
}
