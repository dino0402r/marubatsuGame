window.onload = onloadAction;

const CIRCLE = "⚫︎";
const CROSS = "×"

let turn = 1;

let isRun = true;

function $(id) {
    return document.getElementById(id);
}

function isCircle() {
    return turn % 2 === 1;
}

function changeNowPlayer() {
    if (isCircle()) $("tool_nowPlayer").innerHTML = CIRCLE + "のターン";
    else $("tool_nowPlayer").innerHTML = CROSS + "のターン";
}


function winLoseResults(message) {
    isRun = false;
    $("tool_resultText").innerHTML = message;
}

function clickToCheck(e) {
    if (!isRun) return;
    let id = e.target.id;
    let object = $(id);
    if (object.value !== "") return;
    if (isCircle()) object.value = CIRCLE;
    else object.value = CROSS;
    if (completeMark()) return;
    turn++;
    changeNowPlayer();
}

const ID_LIST = [
    ["s1", "s2", "s3"],
    ["s4", "s5", "s6"],
    ["s7", "s8", "s9"]
];

function onloadAction() {
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
            $(ID_LIST[row][col]).onclick = clickToCheck;
        }
    }
}

function isComplete(firstId, secondId, thirdId) {
    if ($(firstId).value === "" || $(secondId).value === "" || $(thirdId).value === "") return;
    else if ($(firstId).value === $(secondId).value && $(secondId).value === [thirdId].value) return true;
    else return false;
}

function completeMark() {
    let isEnd = false;
    for (let row = 0; row < 3; row++) {
        isComplete(ID_LIST[row][0], ID_LIST[row][1], ID_LIST[row][2]);
        if (isEnd) return true;
    }
    for (let col = 0; col < 3; col++) {
        isComplete(ID_LIST[col][0], ID_LIST[col][1], ID_LIST[col][2]);
        if (isEnd) return true;
    }
    isEnd = isComplete(ID_LIST[0][2], ID_LIST[1][1], ID_LIST[2][0]);
    if (isEnd) {
        return true;
    }
    isEnd = isComplete(ID_LIST[0][0], ID_LIST[1][1], ID_LIST[2][2]);
    if (isEnd) {
        return true;
    }
    else return false;
}
