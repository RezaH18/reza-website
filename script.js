// LOGIN
function login(){
let name = document.getElementById("username").value;

if(name === ""){
alert("Enter your name!");
return;
}

localStorage.setItem("user", name);
window.location.href = "index.html";
}

// SAVE TRAINING DATA
function saveData(){
let data = {
jog: document.getElementById("jog").value,
dribble: document.getElementById("dribble").value,
shoot: document.getElementById("shoot").value,
pass: document.getElementById("pass").value
};

localStorage.setItem("training", JSON.stringify(data));

alert("Saved ✅");

loadChart();
updateLevel();
}

// LOAD CHART
function loadChart(){
let data = JSON.parse(localStorage.getItem("training")) || {};

let ctx = document.getElementById("chart");

if(!ctx) return;

new Chart(ctx, {
type: 'bar',
data: {
labels: ["Jogging","Dribbling","Shooting","Passing"],
datasets: [{
label: "Training Minutes",
data: [
Number(data.jog)||0,
Number(data.dribble)||0,
Number(data.shoot)||0,
Number(data.pass)||0
]
}]
}
});
}

// LEVEL SYSTEM
function updateLevel(){
let data = JSON.parse(localStorage.getItem("training")) || {};

let total =
(Number(data.jog)||0) +
(Number(data.dribble)||0) +
(Number(data.shoot)||0) +
(Number(data.pass)||0);

let level = Math.floor(total / 50);

let el = document.getElementById("level");
if(el){
el.innerHTML = "Level " + level + " 🔥 | XP: " + total;
}
}

// DAILY CHALLENGE
function dailyChallenge(){
let challenges = [
"100 Dribbles ⚽",
"50 Push-ups 💪",
"20 Shots 🎯",
"30 min Jogging 🏃",
"10 Sprints ⚡"
];

let el = document.getElementById("challenge");
if(el){
el.innerHTML = challenges[Math.floor(Math.random()*challenges.length)];
}
}

// SMART COACH
function coachTips(){
let data = JSON.parse(localStorage.getItem("training")) || {};

let msg = "Train harder 🔥";

if((data.dribble||0) < 20){
msg = "Improve dribbling like Neymar ⚽";
}
else if((data.shoot||0) < 20){
msg = "Shoot like Ronaldo 🎯";
}
else if((data.pass||0) < 20){
msg = "Pass like Messi 🧠";
}

let el = document.getElementById("coach");
if(el){
el.innerHTML = msg;
}
}

// LANGUAGE (basic for now)
function changeLanguage(){
alert("Language switched 🌍");
}

// ON LOAD (RUN EVERYTHING)
window.onload = function(){

// welcome user
let user = localStorage.getItem("user");
let welcome = document.getElementById("welcome");
if(user && welcome){
welcome.innerHTML = "Welcome " + user + " 🔥";
}

// run systems
dailyChallenge();
coachTips();
loadChart();
updateLevel();

};
