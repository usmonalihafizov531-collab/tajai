/* =========================================================
   TAJ AI — Илм — Фурӯғи маърифат
   OFFLINE SCRIPT
   ========================================================= */


/* =========================================================
   1. 30 ТЕСТ
   ========================================================= */

const questions = [
    { q:"HTML барои чӣ истифода мешавад?", a:["Сохтани сохтори сайт","Монтажи видео","Гӯш кардани мусиқӣ","Бозӣ"], c:0 },
    { q:"CSS барои чӣ истифода мешавад?", a:["Сохтани акс","Зебо кардани сайт","Сабти овоз","Бозӣ"], c:1 },
    { q:"JavaScript барои чӣ лозим аст?", a:["Интерактивӣ кардани сайт","Танҳо расм","Танҳо мусиқӣ","Танҳо видео"], c:0 },
    { q:"CPU чист?", a:["Монитор","Клавиатура","Протсессор","Муш"], c:2 },
    { q:"RAM чист?", a:["Принтер","Хотираи фаврӣ","Монитор","Муш"], c:1 },
    { q:"Кадомаш браузер аст?", a:["Windows","CPU","Google Chrome","HTML"], c:2 },
    { q:"Windows чист?", a:["Браузер","Системаи оператсионӣ","Протсессор","Клавиатура"], c:1 },
    { q:"1 Byte чанд Bit дорад?", a:["4","16","2","8"], c:3 },
    { q:"Python чист?", a:["Компютер","Монитор","Забони барномасозӣ","Браузер"], c:2 },
    { q:"HTML кадом васеъшавӣ дорад?", a:[".jpg",".mp3",".exe",".html"], c:3 },

    { q:"CSS кадом васеъшавӣ дорад?", a:[".html",".css",".jpg",".mp4"], c:1 },
    { q:"JavaScript кадом васеъшавӣ дорад?", a:[".png",".txt",".js",".css"], c:2 },
    { q:"URL чист?", a:["Вирус","Компютер","Суроғаи вебсаҳифа","Принтер"], c:2 },
    { q:"Internet чист?", a:["Барнома","Шабакаи ҷаҳонии компютерҳо","Клавиатура","Принтер"], c:1 },
    { q:"Keyboard чист?", a:["Муш","CPU","RAM","Клавиатура"], c:3 },
    { q:"Mouse чист?", a:["Муш","Клавиатура","CPU","RAM"], c:0 },
    { q:"Monitor барои чӣ истифода мешавад?", a:["Сабти овоз","Нишон додани маълумот","Сохтани сайт","Чоп кардан"], c:1 },
    { q:"Алгоритм чист?", a:["Файл","Монитор","Қадамҳои пайдарпай барои ҳалли масъала","Бозӣ"], c:2 },
    { q:"Кадомаш забони барномасозӣ аст?", a:["JPEG","MP3","PNG","JavaScript"], c:3 },
    { q:"PNG чист?", a:["Формати тасвир","Забони барномасозӣ","Браузер","CPU"], c:0 },

    { q:"MP3 бештар барои чӣ истифода мешавад?", a:["Тасвир","Код","Файли аудио","Сайт"], c:2 },
    { q:"HTML чӣ маъно дорад?", a:["Home Tool Mark Language","HyperText Markup Language","High Text Machine Language","Hyper Tool Main Language"], c:1 },
    { q:"CSS чӣ маъно дорад?", a:["Computer Style System","Code Style Software","Cascading Style Sheets","Creative System Sheet"], c:2 },
    { q:"Кадом тег барои сарлавҳаи калон истифода мешавад?", a:["<p>","<img>","<button>","<h1>"], c:3 },
    { q:"Кадом тег барои параграф аст?", a:["<h1>","<p>","<img>","<body>"], c:1 },
    { q:"Кадом тег барои расм аст?", a:["<photo>","<picture>","<image>","<img>"], c:3 },
    { q:"Кадом CSS хусусият ранги матнро иваз мекунад?", a:["font-size","margin","color","display"], c:2 },
    { q:"Кадом CSS хусусият андозаи матнро иваз мекунад?", a:["color","font-size","margin","display"], c:1 },
    { q:"JavaScript чӣ кор карда метавонад?", a:["Танҳо расм нигоҳ дорад","Танҳо матн","Ба пахши тугма ҷавоб диҳад","Ҳеҷ чиз"], c:2 },
    { q:"Folder чист?", a:["Браузер","Ҷузвадон барои нигоҳ доштани файлҳо","Протсессор","Клавиатура"], c:1 }
];


/* =========================================================
   2. 50 ЛУҒАТ
   ========================================================= */

const dictionary = [
    ["Computer","Компютер"],
    ["Website","Вебсайт"],
    ["Keyboard","Клавиатура"],
    ["Mouse","Муш"],
    ["Monitor","Монитор"],
    ["Internet","Интернет"],
    ["Program","Барнома"],
    ["Code","Код"],
    ["Browser","Браузер"],
    ["File","Файл"],
    ["Folder","Ҷузвадон"],
    ["Software","Нармафзор"],
    ["Hardware","Таҷҳизот"],
    ["Screen","Экран"],
    ["Password","Рамз"],
    ["Username","Номи корбар"],
    ["Network","Шабака"],
    ["Server","Сервер"],
    ["Data","Маълумот"],
    ["Database","Пойгоҳи додаҳо"],
    ["Technology","Технология"],
    ["Science","Илм"],
    ["Education","Маориф"],
    ["School","Мактаб"],
    ["Student","Хонанда"],
    ["Teacher","Омӯзгор"],
    ["Book","Китоб"],
    ["Lesson","Дарс"],
    ["Question","Савол"],
    ["Answer","Ҷавоб"],
    ["Correct","Дуруст"],
    ["Wrong","Нодуруст"],
    ["Score","Хол"],
    ["Test","Санҷиш"],
    ["Knowledge","Дониш"],
    ["Learning","Омӯзиш"],
    ["Algorithm","Алгоритм"],
    ["Computer Science","Информатика"],
    ["Function","Функсия"],
    ["Variable","Тағйирёбанда"],
    ["Array","Массив"],
    ["Loop","Давр"],
    ["Button","Тугма"],
    ["Image","Тасвир"],
    ["Audio","Овоз"],
    ["Video","Видео"],
    ["Application","Замима"],
    ["Storage","Захирагоҳ"],
    ["Information","Иттилоот"],
    ["Internet Browser","Браузери интернетӣ"]
];


/* =========================================================
   3. ҲОЛАТИ САЙТ
   ========================================================= */

let totalScore =
    Number(localStorage.getItem("tajTotalScore")) || 0;

let unlockedPackage =
    Number(localStorage.getItem("tajUnlockedPackage")) || 0;

if (unlockedPackage < 0) {
    unlockedPackage = 0;
}

if (unlockedPackage > 2) {
    unlockedPackage = 2;
}

let currentPackage = 0;
let currentQuestion = 0;
let packageScore = 0;
let answered = false;

let lastAIAnswer =
    "Салом! Ман TAJ AI ҳастам. Саволатро навис.";


/* =========================================================
   4. ГУЗАШТАН БА САҲИФАҲО
   ========================================================= */

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(function(page) {
        page.classList.remove("active");
    });

    const page = document.getElementById(pageId);

    if (!page) return;

    page.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (pageId === "dictionary") {
        loadDictionary();
    }

    if (pageId === "quiz") {
        updateScore();
        updatePackages();
    }
}


/* =========================================================
   5. ХОЛ
   ========================================================= */

function updateScore() {

    const total = document.getElementById("totalScore");
    const home = document.getElementById("homeScore");

    if (total) {
        total.textContent = totalScore;
    }

    if (home) {
        home.textContent = totalScore;
    }
}


/* =========================================================
   6. БАСТАҲО
   ========================================================= */

function updatePackages() {

    const pack0 = document.getElementById("pack0");
    const pack1 = document.getElementById("pack1");
    const pack2 = document.getElementById("pack2");

    if (pack0) {
        pack0.innerHTML =
            "🟢<b>Бастаи 1</b><small>Тестҳои 1–10</small>";
    }

    if (pack1) {

        if (unlockedPackage >= 1) {
            pack1.innerHTML =
                "🟢<b>Бастаи 2</b><small>Тестҳои 11–20</small>";
        } else {
            pack1.innerHTML =
                "🔒<b>Бастаи 2</b><small>100 хол лозим</small>";
        }
    }

    if (pack2) {

        if (unlockedPackage >= 2) {
            pack2.innerHTML =
                "🟢<b>Бастаи 3</b><small>Тестҳои 21–30</small>";
        } else {
            pack2.innerHTML =
                "🔒<b>Бастаи 3</b><small>100 хол лозим</small>";
        }
    }
}


/* =========================================================
   7. ОҒОЗИ БАСТА
   ========================================================= */

function startPackage(packageNumber) {

    if (packageNumber > unlockedPackage) {

        alert(
            "🔒 Ин баста ҳоло баста аст.\n\n" +
            "Барои кушодан 100 хол гирифтан лозим."
        );

        return;
    }

    currentPackage = packageNumber;

    currentQuestion = packageNumber * 10;

    packageScore = 0;
 
    answered = false;

    const card = document.getElementById("quizCard");

    if (card) {
        card.style.display = "block";
    }

    showPage("quiz");

    loadQuestion();
}


/* =========================================================
   8. НИШОН ДОДАНИ САВОЛ
   ========================================================= */

function loadQuestion() {

    answered = false;

    const question = questions[currentQuestion];

    if (!question) {
        finishPackage();
        return;
    }

    const number =
        document.getElementById("questionNumber");

    const score =
        document.getElementById("packageScore");

    const questionText =
        document.getElementById("question");

    const message =
        document.getElementById("quizMessage");

    const continueBtn =
        document.getElementById("continueBtn");

    const progress =
        document.getElementById("progressBar");

    const answers =
        document.getElementById("answers");

    if (number) {

        const localNumber =
            (currentQuestion % 10) + 1;

        number.textContent =
            "Савол " +
            localNumber +
            " аз 10";
    }

    if (score) {
        score.textContent = packageScore;
    }

    if (questionText) {
        questionText.textContent = question.q;
    }

    if (message) {
        message.textContent = "";
    }

    if (continueBtn) {
        continueBtn.style.display = "none";
    }

    if (progress) {

        const localNumber =
            (currentQuestion % 10) + 1;

        progress.style.width =
            ((localNumber - 1) / 10 * 100) + "%";
    }

    if (!answers) return;

    answers.innerHTML = "";

    question.a.forEach(function(answer, index) {

        const button =
            document.createElement("button");

        button.className = "answer";

        button.textContent =
            answer;

        button.type = "button";

        button.addEventListener(
            "click",
            function() {
                checkAnswer(index, button);
            }
        );

        answers.appendChild(button);
    });
}


/* =========================================================
   9. САНҶИШИ ҶАВОБ
   ========================================================= */

function checkAnswer(selected, selectedButton) {

    if (answered) return;

    answered = true;

    const question =
        questions[currentQuestion];

    const buttons =
        document.querySelectorAll(".answer");

    buttons.forEach(function(button) {
        button.disabled = true;
    });

    const message =
        document.getElementById("quizMessage");

    const continueBtn =
        document.getElementById("continueBtn");

    if (selected === question.c) {

        selectedButton.classList.add("correct");

        packageScore += 10;
        totalScore += 10;

        if (message) {
            message.textContent =
                "✅ Дуруст! +10 хол";
        }

        localStorage.setItem(
            "tajTotalScore",
            totalScore
        );

        updateScore();

    } else {

        selectedButton.classList.add("wrong");

        buttons[question.c].classList.add("correct");

        if (message) {
            message.textContent =
                "❌ Нодуруст! Ҷавоби дуруст: " +
                question.a[question.c];
        }
    }

    const packageNumber =
        currentPackage;

    if (
        packageScore >= 100 &&
        packageNumber < 2 &&
        unlockedPackage < packageNumber + 1
    ) {

        unlockedPackage =
            packageNumber + 1;

        localStorage.setItem(
            "tajUnlockedPackage",
            unlockedPackage
        );

        updatePackages();

        if (message) {

            message.textContent +=
                " 🎉 Бастаи нав кушода шуд!";
        }
    }

    if (continueBtn) {
        continueBtn.style.display = "block";
    }
}


/* =========================================================
   10. САВОЛИ НАВБАТӢ
   ========================================================= */

function nextQuestion() {

    currentQuestion++;

    const end =
        (currentPackage + 1) * 10;

    if (currentQuestion >= end) {

        finishPackage();

        return;
    }

    loadQuestion();
}


/* =========================================================
   11. АНҶОМИ БАСТА
   ========================================================= */

function finishPackage() {

    const finalScore =
        document.getElementById("finalScore");

    if (finalScore) {
        finalScore.textContent =
            packageScore;
    }

    const card =
        document.getElementById("quizCard");

    if (card) {
        card.style.display = "none";
    }

    showPage("result");
}


/* =========================================================
   12. ЛУҒАТ
   ========================================================= */

function loadDictionary() {

    const list =
        document.getElementById("dictionaryList");

    if (!list) return;

    list.innerHTML = "";

    dictionary.forEach(function(item) {

        const div =
            document.createElement("div");

        div.className = "word";

        const english =
            document.createElement("b");

        english.textContent =
            item[0];

        const tajik =
            document.createElement("span");

        tajik.textContent =
            item[1];

        div.appendChild(english);
        div.appendChild(tajik);

        list.appendChild(div);
    });
}


/* =========================================================
   13. ҶУСТУҶӮИ ЛУҒАТ
   ========================================================= */

function searchDictionary() {

    const input =
        document.getElementById("searchWord");

    if (!input) return;

    const search =
        input.value.toLowerCase().trim();

    document
        .querySelectorAll(".word")
        .forEach(function(word) {

            const text =
                word.textContent.toLowerCase();

            if (text.includes(search)) {
                word.style.display = "";
            } else {
                word.style.display = "none";
            }
        });
}


/* =========================================================
   14. DARK MODE
   ========================================================= */

function toggleDark() {

    document.body.classList.toggle("dark");

    const dark =
        document.body.classList.contains("dark");

    localStorage.setItem(
        "tajDarkMode",
        dark ? "1" : "0"
    );
}


/* =========================================================
   15. ХОНДАНИ САҲИФА
   ========================================================= */

function speakPage() {

    if (!("speechSynthesis" in window)) {

        alert(
            "Браузери шумо имконияти хондани овозиро надорад."
        );

        return;
    }

    window.speechSynthesis.cancel();

    const active =
        document.querySelector(".page.active");

    if (!active) return;

    const text =
        active.innerText;

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = "tg-TJ";

    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
}


/* =========================================================
   16. ХОНДАНИ ҶАВОБИ TAJ AI
   ========================================================= */

function speakLastAI() {

    if (!("speechSynthesis" in window)) {

        alert(
            "Браузери шумо имконияти овозиро надорад."
        );

        return;
    }

    window.speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(
            lastAIAnswer
        );

    speech.lang = "tg-TJ";

    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
}


/* =========================================================
   17. ДОНИШНОМАИ HTML
   ========================================================= */

const htmlTags = {

    html: "HTML — решаи асосии ҳуҷҷати HTML мебошад. Қисми асосии тамоми вебсаҳифа дар дохили он ҷойгир мешавад.",
    head: "HEAD — маълумоти хизматии саҳифа, мисли title, meta ва link-ро нигоҳ медорад.",

    body: "BODY — тамоми мундариҷаи намоёни вебсаҳифа дар дохили body ҷойгир мешавад.",

    title: "TITLE — номи саҳифаро дар ҷадвали браузер нишон медиҳад.",

    meta: "META — маълумоти иловагӣ дар бораи саҳифа, масалан кодгузорӣ ва viewport.",

    link: "LINK — барои пайваст кардани файлҳои беруна, масалан CSS, истифода мешавад.",

    script: "SCRIPT — барои пайваст кардан ё навиштани JavaScript истифода мешавад.",

    style: "STYLE — барои навиштани CSS дар дохили HTML истифода мешавад.",

    header: "HEADER — қисми болоии саҳифа ё бахш мебошад.",

    nav: "NAV — барои меню ва паймоиши сайт истифода мешавад.",

    main: "MAIN — мундариҷаи асосии саҳифаро муайян мекунад.",

    section: "SECTION — як қисми алоҳидаи саҳифаро ташкил медиҳад.",

    footer: "FOOTER — қисми поёнии саҳифа мебошад.",

    div: "DIV — контейнер барои гурӯҳбандӣ ва ҷойгир кардани элементҳо.",

    h1: "H1 — сарлавҳаи асосӣ ва калонтарини саҳифа.",

    h2: "H2 — сарлавҳаи сатҳи дуюм.",

    h3: "H3 — сарлавҳаи сатҳи сеюм.",

    p: "P — барои навиштани параграф ё матн истифода мешавад.",

    a: "A — барои сохтани пайванд ба саҳифа ё суроғаи дигар.",

    button: "BUTTON — барои сохтани тугма ва иҷрои амал истифода мешавад.",

    input: "INPUT — барои гирифтани маълумот аз корбар истифода мешавад.",

    img: "IMG — барои нишон додани расм истифода мешавад.",

    span: "SPAN — барои гурӯҳбандӣ ё тағйир додани қисми хурди матн истифода мешавад.",

    ul: "UL — рӯйхати бе рақам месозад.",

    ol: "OL — рӯйхати рақамдор месозад.",

    li: "LI — як элементи рӯйхати UL ё OL мебошад.",

    form: "FORM — барои ҷамъ кардани маълумоти воридкардаи корбар.",

    label: "LABEL — номи ё тавсифи як input мебошад.",

    table: "TABLE — барои сохтани ҷадвал.",

    tr: "TR — сатри ҷадвал.",

    td: "TD — ҳуҷайраи одии ҷадвал.",

    th: "TH — ҳуҷайраи сарлавҳаи ҷадвал."
};


/* =========================================================
   18. ДОНИШНОМАИ CSS
   ========================================================= */

const cssKnowledge = {

    color: "color — ранги матнро тағйир медиҳад.",

    background: "background — заминаи элементро муайян мекунад.",

    "background-color":
        "background-color — ранги заминаи элементро муайян мекунад.",

    "font-size":
        "font-size — андозаи ҳарфҳоро муайян мекунад.",

    "font-family":
        "font-family — навъи шрифтро муайян мекунад.",

    "font-weight":
        "font-weight — ғафсии матнро муайян мекунад.",

    margin:
        "margin — фосилаи берунии элементро муайян мекунад.",

    padding:
        "padding — фосилаи дохилии элементро муайян мекунад.",

    width:
        "width — паҳнои элементро муайян мекунад.",

    height:
        "height — баландии элементро муайян мекунад.",

    display:
        "display — тарзи ҷойгиршавии элементро муайян мекунад.",

    position:
        "position — тарзи ҷойгиршавии элементро муайян мекунад.",

    border:
        "border — сарҳади элементро месозад.",

    "border-radius":
        "border-radius — кунҷҳои элементро гирд мекунад.",

    "text-align":
        "text-align — ҷойгиршавии матнро муайян мекунад.",

    "box-shadow":
        "box-shadow — сояи элементро месозад.",

    "z-index":
        "z-index — тартиби қабатҳои элементҳоро муайян мекунад."
};


/* =========================================================
   19. ДОНИШНОМАИ JAVASCRIPT
   ========================================================= */

const jsKnowledge = {

    const:
        "const — барои эълон кардани тағйирёбандае истифода мешавад, ки дубора таъйин намешавад.",

    let:
        "let — барои сохтани тағйирёбандаи тағйирёбанда истифода мешавад.",

    var:
        "var — усули кӯҳнатари эълон кардани тағйирёбанда дар JavaScript.",

    function:
        "function — барои сохтани функсия истифода мешавад.",

    if:
        "if — шартро месанҷад.",

    else:
        "else — вақте истифода мешавад, ки шарти if иҷро нашавад.",

    for:
        "for — барои такрор кардани амалҳо истифода мешавад.",

    while:
        "while — то дуруст будани шарт амалро такрор мекунад.",

    return:
        "return — натиҷаи функсияро бармегардонад.",

    document:
        "document — ба ҳуҷҷати HTML тавассути JavaScript дастрасӣ медиҳад.",

    getElementById:
        "getElementById — элементи HTML-ро бо ID пайдо мекунад.",

    querySelector:
        "querySelector — аввалин элементи мувофиқро пайдо мекунад.",

    querySelectorAll:
        "querySelectorAll — ҳамаи элементҳои мувофиқро пайдо мекунад.",

    createElement:
        "createElement — элементи нави HTML месозад.",

    addEventListener:
        "addEventListener — ба рӯй додани амал, мисли click, реаксия медиҳад.",

    localStorage:
        "localStorage — маълумотро дар браузер нигоҳ медорад.",

    setItem:
        "setItem — маълумотро дар localStorage сабт мекунад.",

    getItem:
        "getItem — маълумотро аз localStorage мехонад.",

    classList:
        "classList — барои илова ё хориҷ кардани class-и HTML истифода мешавад.",

    textContent:
        "textContent — матни дохили элементро тағйир медиҳад.",

    innerHTML:
        "innerHTML — HTML-и дохили элементро тағйир медиҳад."
};


/* =========================================================
   20. ФУНКСИЯҲОИ ХУДИ САЙТ
   ========================================================= */

const siteFunctions = {

    showPage:
        "showPage — саҳифаи интихобшударо нишон медиҳад ва саҳифаҳои дигарро пинҳон мекунад.",

    checkAnswer:
        "checkAnswer — ҷавоби тестро месанҷад ва барои ҷавоби дуруст 10 хол медиҳад.",

    nextQuestion:
        "nextQuestion — ба саволи навбатӣ мегузарад.",

    finishPackage:
        "finishPackage — натиҷаи бастаи тестро нишон медиҳад.",

    loadDictionary:
        "loadDictionary — калимаҳои луғатро дар саҳифа нишон медиҳад.",

    searchDictionary:
        "searchDictionary — калимаҳои луғатро ҷустуҷӯ мекунад.",

    toggleDark:
        "toggleDark — ҳолати Dark Mode-ро фаъол ё ғайрифаъол мекунад.",

    updateScore:
        "updateScore — холро дар саҳифаи тест ва саҳифаи асосӣ нав мекунад.",

    updatePackages:
        "updatePackages — ҳолати бастаҳои тестро нав мекунад.",

    startPackage:
        "startPackage — бастаи интихобшудаи тестҳоро оғоз мекунад.",

    loadQuestion:
        "loadQuestion — саволи ҷорӣ ва вариантҳои ҷавобро нишон медиҳад.",

    speakPage:
        "speakPage — матни саҳифаи фаъолро бо овоз мехонад.",

    speakLastAI:
        "speakLastAI — ҷавоби охирини TAJ AI-ро бо овоз мехонад.",

    addAIMessage:
        "addAIMessage — паёми корбар ё TAJ AI-ро ба чат илова мекунад.",

    sendTAJAIMessage:
        "sendTAJAIMessage — паёми корбарро гирифта, ҷавоби офлайн медиҳад."
};


/* =========================================================
   21. ҶАВОБ ДОДАН БА ТЕГҲОИ HTML
   ========================================================= */

function getHTMLTagAnswer(text) {

    const q = text.toLowerCase();

    for (const tag in htmlTags) {

        if (
            q.includes("<" + tag + ">") ||
            q.includes(" " + tag + " ") ||
            q.includes("тег " + tag) ||
            q.includes("tag " + tag) ||
            q === tag
        ) {

            return htmlTags[tag];
        }
    }

    if (
        q.includes("тегҳои html") ||
        q.includes("тегхо") ||
        q.includes("html тег")
    ) {

        return (
            "📌 Тегҳои асосии HTML дар сайти ту:\n\n" +
            Object.keys(htmlTags)
                .map(function(tag) {
                    return "<" + tag + ">";
                })
                .join(", ")
        );
    }

    return null;
}


/* =========================================================
   22. ТЕГҲОИ ВОҚЕИИ HTML-И САЙТ
   ========================================================= */

function getActualSiteTags() {

    const elements =
        document.querySelectorAll("*");

    const tags = {};

    elements.forEach(function(element) {
const tag =
            element.tagName.toLowerCase();

        tags[tag] =
            (tags[tag] || 0) + 1;
    });

    return tags;
}


/* =========================================================
   23. CSS
   ========================================================= */

function getCSSAnswer(text) {

    const q = text.toLowerCase();

    for (const property in cssKnowledge) {

        if (q.includes(property)) {

            return cssKnowledge[property];
        }
    }

    if (
        q.includes("css чист") ||
        q.includes("css барои чӣ") ||
        q.includes("css барои чи")
    ) {

        return (
            "🎨 CSS — Cascading Style Sheets мебошад. " +
            "Он барои зебо кардан ва тарҳрезии вебсаҳифа истифода мешавад."
        );
    }

    return null;
}


/* =========================================================
   24. JAVASCRIPT
   ========================================================= */

function getJavaScriptAnswer(text) {

    const q = text.toLowerCase();

    for (const item in jsKnowledge) {

        if (q.includes(item.toLowerCase())) {

            return jsKnowledge[item];
        }
    }

    if (
        q.includes("javascript чист") ||
        q.includes("ҷаваскрипт чист") ||
        q.includes("java script чист")
    ) {

        return (
            "⚡ JavaScript — забони барномасозӣ мебошад. " +
            "Дар сайти ту он барои тестҳо, тугмаҳо, холҳо, луғат, " +
            "Dark Mode ва TAJ AI истифода мешавад."
        );
    }

    return null;
}


/* =========================================================
   25. ФУНКСИЯҲОИ САЙТ
   ========================================================= */

function getFunctionAnswer(text) {

    const q = text.toLowerCase();

    for (const name in siteFunctions) {

        if (q.includes(name.toLowerCase())) {

            return (
                "⚙️ " +
                name +
                "()\n\n" +
                siteFunctions[name]
            );
        }
    }

    if (
        q.includes("функсияҳои сайт") ||
        q.includes("функсияхои сайт") ||
        q.includes("чӣ функсия дорад") ||
        q.includes("чи функция дорад")
    ) {

        return (
            "⚙️ Функсияҳои асосии script.js:\n\n" +
            Object.keys(siteFunctions)
                .map(function(name) {
                    return "• " + name + "()";
                })
                .join("\n")
        );
    }

    return null;
}


/* =========================================================
   26. МАЪЛУМОТ ДАР БОРАИ САЙТ
   ========================================================= */

function analyzeSite() {

    const tags =
        getActualSiteTags();

    const tagList =
        Object.keys(tags)
            .map(function(tag) {
                return "<" + tag + ">";
            })
            .join(", ");

    return (
        "🔬 Маълумоти сайти ту:\n\n" +

        "📌 Ном: Илм — Фурӯғи маърифат\n" +

        "🧠 Тестҳо: " +
        questions.length +
        "\n" +

        "📖 Луғат: " +
        dictionary.length +
        " калима\n" +

        "📦 Бастаҳо: 3\n" +

        "⭐ Ҷавоби дуруст: 10 хол\n" +

        "🤖 TAJ AI: офлайн\n" +

        "💻 Технологияҳо: HTML + CSS + JavaScript\n\n" +

        "🏷 Тегҳои воқеии HTML дар саҳифа:\n" +
        tagList
    );
}


/* =========================================================
   27. ТЕСТҲО
   ========================================================= */

function getTestAnswer(text) {

    const q = text.toLowerCase();

    if (
        q.includes("чанд тест") ||
        q.includes("тест чанд") ||
        q.includes("30 тест")
    ) {

        return (
            "🧠 Дар TAJ AI-и ту " +
            questions.length +
            " тест мавҷуд аст.\n\n" +
            "📦 Бастаи 1: тестҳои 1–10\n" +
            "📦 Бастаи 2: тестҳои 11–20\n" +
            "📦 Бастаи 3: тестҳои 21–30\n\n" +
            "⭐ Барои ҳар ҷавоби дуруст 10 хол дода мешавад."
        );
    }

    const match =
        q.match(/тест\s*(\d+)/);

    if (match) {
const number =
            Number(match[1]);

        if (
            number >= 1 &&
            number <= questions.length
        ) {

            const item =
                questions[number - 1];

            return (
                "🧠 Тести " +
                number +
                ":\n\n" +
                item.q +
                "\n\n" +
                item.a
                    .map(function(answer, i) {
                        return (
                            (i + 1) +
                            ". " +
                            answer
                        );
                    })
                    .join("\n")
            );
        }
    }

    if (
        q.includes("хол") ||
        q.includes("балл")
    ) {

        return (
            "⭐ Холи умумии ту ҳоло: " +
            totalScore +
            "\n\n" +
            "Барои ҳар ҷавоби дуруст 10 хол мегирӣ."
        );
    }

    return null;
}


/* =========================================================
   28. ЛУҒАТ — ҶУСТУҶӮ АЗ TAJ AI
   ========================================================= */

function getDictionaryAnswer(text) {

    const q =
        text.toLowerCase().trim();

    if (
        q.includes("чанд луғат") ||
        q.includes("луғат чанд") ||
        q.includes("50 калима")
    ) {

        return (
            "📖 Дар луғати TAJ AI " +
            dictionary.length +
            " калимаи English — Тоҷикӣ мавҷуд аст."
        );
    }

    for (const item of dictionary) {

        const english =
            item[0].toLowerCase();

        const tajik =
            item[1].toLowerCase();

        if (
            q.includes(english) ||
            q.includes(tajik)
        ) {

            return (
                "📖 " +
                item[0] +
                " = " +
                item[1]
            );
        }
    }

    return null;
}


/* =========================================================
   29. ҶАВОБҲОИ УМУМӢ
   ========================================================= */

function getGeneralAnswer(text) {

    const q = text.toLowerCase();

    if (
        q.includes("салом") ||
        q.includes("ассалом") ||
        q.includes("салом алейкум")
    ) {

        return (
            "👋 Салом! Ман TAJ AI ҳастам.\n\n" +
            "Ман офлайн кор мекунам ва метавонам " +
            "дар бораи HTML, CSS, JavaScript, " +
            "тестҳо, луғат ва функсияҳои ҳамин сайт маълумот диҳам."
        );
    }

    if (
        q.includes("ту кистӣ") ||
        q.includes("ту кисти") ||
        q.includes("ки ҳастӣ") ||
        q.includes("ки хасти")
    ) {

        return (
            "🤖 Ман TAJ AI ҳастам — ёвари офлайнӣ " +
            "дар дохили сайти «Илм — Фурӯғи маърифат».\n\n" +
            "Ман бе сервер аз донишномаи дохилии JavaScript истифода мебарам."
        );
    }

    if (
        q.includes("html чист") ||
        q.includes("html барои чӣ") ||
        q.includes("html барои чи")
    ) {

        return (
            "💻 HTML — HyperText Markup Language мебошад.\n\n" +
            "HTML сохтори вебсаҳифаро месозад."
        );
    }

    if (
        q.includes("компютер чист") ||
        q.includes("компютер")
    ) {

        return (
            "🖥 Компютер — дастгоҳест, ки маълумотро қабул, " +
            "коркард, нигоҳдорӣ ва натиҷаро пешниҳод мекунад."
        );
    }

    if (
        q.includes("интернет чист") ||
        q.includes("интернет")
    ) {

        return (
            "🌐 Интернет — шабакаи ҷаҳонии компютерҳо мебошад, " +
            "ки дастгоҳҳоро бо ҳам пайваст мекунад."
        );
    }

    if (
        q.includes("python чист") ||
        q.includes("python")
    ) {

        return (
            "🐍 Python — забони барномасозӣ мебошад."
        );
    }

    if (
        q.includes("алгоритм чист") ||
        q.includes("алгоритм")
    ) {

        return (
            "🧠 Алгоритм — маҷмӯи қадамҳои пайдарпай " +
            "барои ҳалли масъала мебошад."
        );
    }
if (
        q.includes("server чист") ||
        q.includes("сервер чист")
    ) {

        return (
            "🖥 Сервер — компютер ё системаест, ки " +
            "хизмат ё маълумотро ба дигар дастгоҳҳо пешниҳод мекунад.\n\n" +
            "TAJ AI-и ҳозираи ту барои ҷавобҳои дохили донишнома сервер талаб намекунад."
        );
    }

    if (
        q.includes("localstorage") ||
        q.includes("local storage")
    ) {

        return (
            "💾 localStorage — имконияти браузер барои нигоҳ доштани " +
            "маълумот мебошад. Дар сайти ту он барои нигоҳ доштани хол " +
            "ва бастаҳои кушодшуда истифода мешавад."
        );
    }

    if (
        q.includes("офлайн") ||
        q.includes("offline")
    ) {

        return (
            "📴 Бале. TAJ AI-и ин код офлайн кор мекунад.\n\n" +
            "Барои ҷавобҳои дохилии худ ба интернет ё сервер пайваст намешавад."
        );
    }

    return null;
}


/* =========================================================
   30. СИСТЕМАИ АСОСИИ TAJ AI
   ========================================================= */

function getTAJAIAnswer(text) {

    if (!text || !text.trim()) {

        return "❓ Саволатро навис.";
    }

    const q =
        text.toLowerCase().trim();

    let answer;

    answer = getHTMLTagAnswer(q);
    if (answer) return answer;

    answer = getCSSAnswer(q);
    if (answer) return answer;

    answer = getJavaScriptAnswer(q);
    if (answer) return answer;

    answer = getFunctionAnswer(q);
    if (answer) return answer;

    answer = getTestAnswer(q);
    if (answer) return answer;

    answer = getDictionaryAnswer(q);
    if (answer) return answer;

    if (
        q.includes("сайтро") ||
        q.includes("сайт") ||
        q.includes("сохтори сайт") ||
        q.includes("сайти ман")
    ) {

        return analyzeSite();
    }

    answer = getGeneralAnswer(q);
    if (answer) return answer;

    return (
        "🤖 Ман ин саволро ҳоло дар донишномаи офлайнии худ надорам.\n\n" +
        "Ман метавонам ба саволҳо дар бораи:\n" +
        "• HTML\n" +
        "• CSS\n" +
        "• JavaScript\n" +
        "• тегҳо\n" +
        "• функсияҳои сайт\n" +
        "• 30 тест\n" +
        "• луғат\n" +
        "• холҳо\n" +
        "• TAJ AI\n" +
        "ҷавоб диҳам."
    );
}


/* =========================================================
   31. ИЛОВА КАРДАНИ ПАЁМ БА ЧАТ
   ========================================================= */

function addAIMessage(text, type) {

    const chat =
        document.getElementById("chatMessages");

    if (!chat) return;

    const div =
        document.createElement("div");

    if (type === "user") {

        div.className =
            "userMessage";

        div.textContent =
            "👤 " + text;

    } else {

        div.className =
            "aiMessage";

        div.textContent =
            "🤖 " + text;
    }

    chat.appendChild(div);

    chat.scrollTop =
        chat.scrollHeight;
}


/* =========================================================
   32. ФИРИСТОДАНИ ПАЁМИ TAJ AI
   ========================================================= */


async function sendTAJAIMessage(event) {

    if (event) {
        event.preventDefault();
    }

    const input =
        document.getElementById("tajAiInput");

    if (!input) return;

    const text =
        input.value.trim();

    if (!text) return;

    addAIMessage(
        text,
        "user"
    );

    input.value = "";

    addAIMessage(
        "⏳ TAJ AI ба сервер пайваст шуда истодааст...",
        "ai"
    );

    try {

        const response =
            await fetch("http://localhost:3000/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: text
                })
            });

        if (!response.ok) {
            throw new Error("Хатои сервер: " + response.status);
        }

        const data =
            await response.json();

        lastAIAnswer =
            data.answer || "🤖 Сервер ҷавоб надод.";

        addAIMessage(
            lastAIAnswer,
            "ai"
        );

    } catch (error) {

        console.error("TAJ AI Server Error:", error);

        const offlineAnswer =
            getTAJAIAnswer(text);

        lastAIAnswer =
            offlineAnswer;

        addAIMessage(
            "⚠️ Ба сервер пайваст нашуд. Ҷавоби офлайнӣ:\n\n" +
            offlineAnswer,
            "ai"
        );
    }
}


/* =========================================================
   33. ОМОДА КАРДАНИ TAJ AI
   ========================================================= */

function setupTAJAI() {

    const form =
        document.getElementById("tajAiForm");

    const input =
        document.getElementById("tajAiInput");

    if (form) {
form.addEventListener(
            "submit",
            sendTAJAIMessage
        );
    }

    if (input) {

        input.addEventListener(
            "keydown",
            function(event) {

                if (
                    event.key === "Enter" &&
                    !event.shiftKey
                ) {

                    event.preventDefault();

                    if (form) {
                        form.requestSubmit();
                    }
                }
            }
        );
    }
}


/* =========================================================
   34. ФУНКСИЯҲОРО БАРОИ HTML ГЛОБАЛӢ МЕКУНЕМ
   ========================================================= */

window.showPage = showPage;
window.startPackage = startPackage;
window.nextQuestion = nextQuestion;
window.toggleDark = toggleDark;
window.speakPage = speakPage;
window.speakLastAI = speakLastAI;
window.searchDictionary = searchDictionary;
window.sendTAJAIMessage = sendTAJAIMessage;
window.checkAnswer = checkAnswer;


/* =========================================================
   35. ОМОДА ШУДАНИ САЙТ
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        /* Dark Mode */
        if (
            localStorage.getItem("tajDarkMode") === "1"
        ) {

            document.body.classList.add("dark");
        }

        /* Хол */
        updateScore();

        /* Бастаҳо */
        updatePackages();

        /* Луғат */
        loadDictionary();

        /* Ҷустуҷӯ */
        const search =
            document.getElementById("searchWord");

        if (search) {

            search.addEventListener(
                "input",
                searchDictionary
            );
        }

        /* TAJ AI */
        setupTAJAI();
    }
);