let darkModeBtn = document.getElementById("darkModeBtn");

let isDark = false;

darkModeBtn.onclick = function() {

    if (isDark == false) {
        document.body.style.backgroundColor = "#352044";
        document.body.style.color = "white";
        isDark = true;
    }

    else {
        document.body.style.backgroundColor = "#DBC2E8";
        document.body.style.color = "#352044";
        isDark = false;
    }

};
let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");
searchBtn.onclick = function() {
let searchText = searchInput.value;
if (searchText == "") {
    alert("اكتبي كلمة للبحث");
}
else {
    window.find(searchText);
}
};
let quizResult = document.getElementById("quizResult");
let quizButtons = document.querySelectorAll("#quiz button");
quizButtons.forEach(function(button) {
button.onclick = function() {
if (button.textContent == "JavaScript") {
    quizResult.textContent = "إجابة صحيحة! برافو 🎉";
}
else {
    quizResult.textContent = "إجابة غلط، حاولي تاني 😊";
}
};
});
let topBtn = document.getElementById("topBtn");
topBtn.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
let dateTime = document.getElementById("dateTime");

function showDateTime() {
    let now = new Date();

    dateTime.textContent =
        now.toLocaleDateString("ar-EG") + " - " +
        now.toLocaleTimeString("ar-EG");
}

showDateTime();
setInterval(showDateTime, 1000);
let welcomeBtn = document.getElementById("welcomeBtn");
let welcomeMessage = document.getElementById("welcomeMessage");

welcomeBtn.onclick = function() {
    welcomeMessage.textContent = "أهلاً بك في موقعي البحثي! 💜 أتمنى لك تجربة ممتعة ومفيدة في التعرف على الذكاء الاصطناعي ودوره في عالم البرمجة.";
};