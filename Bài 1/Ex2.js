const questions = [
{
question:"HTML là viết tắt của từ gì?",
options:[
"Hyper Text Markup Language",
"Home Tool Markup Language",
"Hyperlinks and Text Markup Language",
"Hyper Text Markdown Language"
],
answer:0
},
{
question:"Thẻ nào dùng để chèn hình ảnh vào web?",
options:["img","image","src","picture"],
answer:0
},
{
question:"CSS viết tắt của từ gì?",
options:[
"Creative Style Sheet",
"Cascading Style Sheets",
"Colorful Style Sheets",
"Computer Style Sheets"
],
answer:1
},
{
question:"Thẻ nào dùng để tạo liên kết?",
options:["a","link","href","url"],
answer:0
},
{
question:"Thuộc tính đổi màu chữ trong CSS?",
options:["font-color","text-color","color","font-style"],
answer:2
},
{
question:"JavaScript dùng để?",
options:[
"Tạo giao diện",
"Tạo cơ sở dữ liệu",
"Xử lý logic web",
"Cài hệ điều hành"
],
answer:2
},
{
question:"Kiểu dữ liệu nào là số?",
options:["string","boolean","number","null"],
answer:2
},
{
question:"Hàm in ra console?",
options:["print()","log()","console.log()","echo()"],
answer:2
},
{
question:"Từ khóa khai báo biến?",
options:["int","var","define","value"],
answer:1
},
{
question:"Sự kiện click chuột?",
options:["onhover","onload","onclick","onchange"],
answer:2
}
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");
const quizContent = document.getElementById("quizContent");

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion(){

answered = false;

const q = questions[currentQuestion];

progressEl.textContent =
`Câu hỏi ${currentQuestion + 1}/${questions.length}`;

scoreEl.textContent = `Điểm: ${score}`;

questionEl.textContent = q.question;

optionsEl.innerHTML = "";

q.options.forEach((option,index)=>{

const btn = document.createElement("div");

btn.classList.add("option");

btn.textContent = option;

btn.addEventListener("click",()=>selectAnswer(index));

optionsEl.appendChild(btn);

});

nextBtn.classList.remove("active");

if(currentQuestion === questions.length - 1){
nextBtn.textContent = "Kết thúc";
}else{
nextBtn.textContent = "Câu tiếp theo";
}

}

function selectAnswer(index){

if(answered) return;

answered = true;

const q = questions[currentQuestion];

const options = document.querySelectorAll(".option");

options.forEach(option=>{
option.classList.add("disabled");
});

if(index === q.answer){

options[index].classList.add("correct");

score++;

scoreEl.textContent = `Điểm: ${score}`;

}else{

options[index].classList.add("wrong");

options[q.answer].classList.add("correct");

}

nextBtn.classList.add("active");

}

nextBtn.addEventListener("click",()=>{

if(!answered) return;

currentQuestion++;

if(currentQuestion < questions.length){

loadQuestion();

}else{

showResult();

}

});

function showResult(){

quizContent.innerHTML = `

<div class="result">
<h2>🎉 Hoàn Thành Quiz</h2>
<p>Bạn đạt <b>${score}/${questions.length}</b> điểm</p>
<button class="restart" onclick="location.reload()">
Chơi lại
</button>
</div>
`;

}

loadQuestion();
