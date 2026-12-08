const currentYear = new Date().getFullYear();

function getAge(singer) {
  return currentYear - singer.year;
}

function createCard(singer) {
    const artistCard = document.createElement("article");
    const h2 = document.createElement("h2");
    h2.textContent = singer.name;
    artistCard.appendChild(h2);
    const p = document.createElement("p");
    p.textContent = singer.description;
    artistCard.appendChild(p);          
    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;
    artistCard.appendChild(img);
    return artistCard;
}

function showCards(list) {
    const section=document.getElementById("cards");
    section.innerHTML="";
    for (const singer of list) {
        section.appendChild(createCard(singer));
    }   
}

const btnFemale = document.getElementById("btnFemale");
function showFemale() {
  showCards(singers.filter(s => s.gender === "female"));
}
btnFemale.addEventListener("click", showFemale);

const btnMale = document.getElementById("btnMale");
function showMale() {
  showCards(singers.filter(s => s.gender === "male"));
}
btnMale.addEventListener("click", showMale);

const btnAll = document.getElementById("btnAll");
function showAll() {
  showCards(singers);
}
btnAll.addEventListener("click", showAll);

const btnAllUnder30 = document.getElementById("btnUnder30");
function showAllUnder30() {
  showCards(singers.filter(s => getAge(s) < 30));
}
btnAllUnder30.addEventListener("click", showAllUnder30);

const btnFemaleUnder30 = document.getElementById("btnFemaleUnder30");
function showFemaleUnder30() {
  showCards(singers.filter(s => s.gender === "female" && getAge(s) < 30));
}
btnFemaleUnder30.addEventListener("click", showFemaleUnder30);

const btnMaleUnder30 = document.getElementById("btnMaleUnder30");
function showMaleUnder30() {
  showCards(singers.filter(s => s.gender === "male" && getAge(s) < 30));
}
btnMaleUnder30.addEventListener("click", showMaleUnder30);
showCards(singers);