const questions = [
{
question:"JavaScript nima?",
answers:[
"Programming Language",
"Database",
"Browser",
"Operating System"
],
correct:0
},

{
question:"let nima uchun ishlatiladi?",
answers:[
"O'zgaruvchi yaratish",
"Function yaratish",
"CSS yozish",
"Array yaratish"
],
correct:0
},

{
question:"const o'zgaruvchisi...",
answers:[
"O'zgartirilmaydi",
"Istalgan payt o'zgaradi",
"Faqat string saqlaydi",
"Faqat number saqlaydi"
],
correct:0
},

{
question:"=== operatori nimani tekshiradi?",
answers:[
"Faqat qiymat",
"Qiymat va Type",
"Faqat Type",
"Hech biri"
],
correct:1
},

{
question:"typeof null nima qaytaradi?",
answers:[
"null",
"undefined",
"object",
"boolean"
],
correct:2
},

{
question:"Array qaysi biri?",
answers:[
"{}",
"[]",
"()",
"<>"
],
correct:1
},

{
question:"push() nima qiladi?",
answers:[
"Boshiga qo'shadi",
"Oxiriga qo'shadi",
"O'chiradi",
"Teskari qiladi"
],
correct:1
},

{
question:"pop() nima qiladi?",
answers:[
"Boshini o'chiradi",
"Oxirini o'chiradi",
"Qo'shadi",
"Tartiblaydi"
],
correct:1
},

{
question:"DOM nimani anglatadi?",
answers:[
"Document Object Model",
"Data Object Method",
"Digital Object Map",
"None"
],
correct:0
},

{
question:"JSON.parse() nima qiladi?",
answers:[
"Object → JSON",
"JSON → Object",
"Delete JSON",
"String qiladi"
],
correct:1
}

];



let currentQuestion = 0;
let score = 0;

const question=document.getElementById("question");
const answers=document.getElementById("answers");
const checkBtn=document.getElementById("checkBtn");
const nextBtn=document.getElementById("nextBtn");
const message=document.getElementById("message");
const progress=document.getElementById("progressBar");
const number=document.getElementById("questionNumber");
const result=document.getElementById("result");
const scoreText=document.getElementById("scoreText");

nextBtn.style.display="none";



function loadQuestion(){

let q=questions[currentQuestion];

question.innerHTML=q.question;

answers.innerHTML="";

message.innerHTML="";

number.innerHTML=`Question ${currentQuestion+1} / ${questions.length}`;

progress.style.width=((currentQuestion)/questions.length)*100+"%";

q.answers.forEach((answer,index)=>{

answers.innerHTML+=`

<div class="answer">

<label>

<input
type="radio"
name="answer"
value="${index}"
>

${answer}

</label>

</div>

`;

});

}

loadQuestion();


checkBtn.onclick=function(){

const selected=document.querySelector("input[name=answer]:checked");

if(!selected){

alert("Please choose one answer!");

return;

}

const value=Number(selected.value);

const cards=document.querySelectorAll(".answer");

cards[questions[currentQuestion].correct]
.classList.add("correct");

if(value===questions[currentQuestion].correct){

score++;

message.innerHTML="✅ Correct!";

}else{

cards[value].classList.add("wrong");

message.innerHTML="❌ Wrong!";

}

checkBtn.style.display="none";

nextBtn.style.display="block";

}

nextBtn.onclick = function () {

    currentQuestion++;

    if (currentQuestion >= questions.length) {

        finishQuiz();

        return;

    }

    loadQuestion();

    checkBtn.style.display = "block";

    nextBtn.style.display = "none";

}



function finishQuiz() {

    progress.style.width = "100%";

    document.querySelector(".container").style.display = "none";

    result.style.display = "flex";

    let percent = Math.round((score / questions.length) * 100);

    scoreText.innerHTML = `
        ✅ Correct : ${score}<br>
        ❌ Wrong : ${questions.length - score}<br><br>
        🎯 Score : ${percent}%
    `;

    // Best Score

    let best = localStorage.getItem("bestScore") || 0;

    if (percent > best) {

        localStorage.setItem("bestScore", percent);

    }

}



const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function () {

    document.body.classList.toggle("dark");

}