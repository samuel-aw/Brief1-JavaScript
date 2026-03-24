//alert("helloooooo !!!");

//Déclarations des compteurs
let score = 0;
let questionsAnswered = 0;
const totalQuestions = 10;

// Attribution de variables aux ID
const btn1 = document.querySelector("#btn-1");
const btn2 = document.querySelector("#btn-2");
const btn3 = document.querySelector("#btn-3");
const btn4 = document.querySelector("#btn-4");
const btn5 = document.querySelector("#btn-5");
const btn6 = document.querySelector("#btn-6");
const btn7 = document.querySelector("#btn-7");
const btn8 = document.querySelector("#btn-8");
const btn9 = document.querySelector("#btn-9");
const btn10 = document.querySelector("#btn-10");
const btn11 = document.querySelector("#btn-11");
const btn12 = document.querySelector("#btn-12");
const btn13 = document.querySelector("#btn-13");
const btn14 = document.querySelector("#btn-14");
const btn15 = document.querySelector("#btn-15");
const btn16 = document.querySelector("#btn-16");
const btn17 = document.querySelector("#btn-17");
const btn18 = document.querySelector("#btn-18");
const btn19 = document.querySelector("#btn-19");
const btn20 = document.querySelector("#btn-20");

// Attribution de variables aux classes
const response1 = document.querySelector(".resp1");
const response2 = document.querySelector(".resp2");
const response3 = document.querySelector(".resp3");
const response4 = document.querySelector(".resp4");
const response5 = document.querySelector(".resp5");
const response6 = document.querySelector(".resp6");
const response7 = document.querySelector(".resp7");
const response8 = document.querySelector(".resp8");
const response9 = document.querySelector(".resp9");
const response10 = document.querySelector(".resp10");

//Fonction pour vérifier la fin du quiz
function verifyEnd(){
    if (questionsAnswered === totalQuestions) {
        document.querySelector("h2").innerHTML =
            `
            <h2> Vous avez terminé le quiz, votre score est de : ${score} / ${totalQuestions}</h2>
            `;
    }
}


// On écoute le déclenchement du click et on rend visible la réponse et on ajoute une couleur en fonction de la réponse
btn1.addEventListener("click", () => {
    response1.classList.add("show-response");
    response1.style.background = "red";

    questionsAnswered++; //On compte une question de plus
    btn1.disabled = true; //désactiver le bouton
    btn2.disabled = true;
    verifyEnd();

}, {once: true}) //{once: true} empêche de cliquer plusieurs fois sur la même question
btn2.addEventListener("click", () => {
    response1.classList.add("show-response");
    response1.style.background = "green";

    score++; //Ajout d'un point dans le score
    questionsAnswered++;
    btn1.disabled = true; //désactiver le bouton
    btn2.disabled = true;
    verifyEnd();
},{once: true})
btn3.addEventListener("click", () => {
    response2.classList.add("show-response");
    response2.style.background = "green";

    score++;
    questionsAnswered++;
    btn3.disabled = true;
    btn4.disabled = true;
    verifyEnd();

},{once: true})
btn4.addEventListener("click", () => {
    response2.classList.add("show-response");
    response2.style.background = "red";

    questionsAnswered++;
    btn3.disabled = true;
    btn4.disabled = true;
    verifyEnd();
},{once: true})
btn5.addEventListener("click", () => {
    response3.classList.add("show-response");
    response3.style.background = "green";

    score++;
    questionsAnswered++;
    btn5.disabled = true;
    btn6.disabled = true;
    verifyEnd();

},{once: true})
btn6.addEventListener("click", () => {
    response3.classList.add("show-response");
    response3.style.background = "red";

    questionsAnswered++;
    btn5.disabled = true;
    btn6.disabled = true;
    verifyEnd();
},{once: true})
btn7.addEventListener("click", () => {
    response4.classList.add("show-response");
    response4.style.background = "red";

    questionsAnswered++;
    btn7.disabled = true;
    btn8.disabled = true;
    verifyEnd();
},{once: true})
btn8.addEventListener("click", () => {
    response4.classList.add("show-response");
    response4.style.background = "green";

    score++;
    questionsAnswered++;
    btn7.disabled = true;
    btn8.disabled = true;
    verifyEnd();
},{once: true})
btn9.addEventListener("click", () => {
    response5.classList.add("show-response");
    response5.style.background = "green";

    score++;
    questionsAnswered++;
    btn9.disabled = true;
    btn10.disabled = true;
    verifyEnd();

},{once: true})
btn10.addEventListener("click", () => {
    response5.classList.add("show-response");
    response5.style.background = "red";

    questionsAnswered++;
    btn9.disabled = true;
    btn10.disabled = true;
    verifyEnd();
},{once: true})
btn11.addEventListener("click", () => {
    response6.classList.add("show-response");
    response6.style.background = "red";

    questionsAnswered++;
    btn11.disabled = true;
    btn12.disabled = true;
    verifyEnd();
},{once: true})
btn12.addEventListener("click", () => {
    response6.classList.add("show-response");
    response6.style.background = "green";

    score++;
    questionsAnswered++;
    btn11.disabled = true;
    btn12.disabled = true;
    verifyEnd();
},{once: true})
btn13.addEventListener("click", () => {
    response7.classList.add("show-response");
    response7.style.background = "green";

    score++;
    questionsAnswered++;
    btn13.disabled = true;
    btn14.disabled = true;
    verifyEnd();

},{once: true})
btn14.addEventListener("click", () => {
    response7.classList.add("show-response");
    response7.style.background = "red";

    questionsAnswered++;
    btn13.disabled = true;
    btn14.disabled = true;
    verifyEnd();
},{once: true})
btn15.addEventListener("click", () => {
    response8.classList.add("show-response");
    response8.style.background = "red";

    questionsAnswered++;
    btn15.disabled = true;
    btn16.disabled = true;
    verifyEnd();
},{once: true})
btn16.addEventListener("click", () => {
    response8.classList.add("show-response");
    response8.style.background = "green";

    score++;
    questionsAnswered++;
    btn15.disabled = true;
    btn16.disabled = true;
    verifyEnd();
},{once: true})
btn17.addEventListener("click", () => {
    response9.classList.add("show-response");
    response9.style.background = "green";

    score++;
    questionsAnswered++;
    btn17.disabled = true;
    btn18.disabled = true;
    verifyEnd();

},{once: true})
btn18.addEventListener("click", () => {
    response9.classList.add("show-response");
    response9.style.background = "red";

    questionsAnswered++;
    btn17.disabled = true;
    btn18.disabled = true;
    verifyEnd();
},{once: true})
btn19.addEventListener("click", () => {
    response10.classList.add("show-response");
    response10.style.background = "green";

    score++;
    questionsAnswered++;
    btn19.disabled = true;
    btn20.disabled = true;
    verifyEnd();

},{once: true})
btn20.addEventListener("click", () => {
    response10.classList.add("show-response");
    response10.style.background = "red";

    questionsAnswered++;
    btn19.disabled = true;
    btn20.disabled = true;
    verifyEnd();
},{once: true})


