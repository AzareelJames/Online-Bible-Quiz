import data from "./data.json" with {type: "json"};

const ans = document.createElement(`select`);
document.body.appendChild(ans);

const enter = document.createElement(`button`);
enter.textContent = `Enter`;
document.body.appendChild(enter);

const question = document.createElement(`h1`);

function pickRandom(min, max){
    return Math.floor(Math.random() * (max - min + 1));
}

question.innerText = 
data[`questions`][pickRandom(0, data[`questions`].length - 1)];

document.body.appendChild(question);

const result = document.createElement(`h2`);
document.body.appendChild(result);

setOptions(data[`choices`][data[`questions`].indexOf(question.innerText)]);

function setOptions(options){
    ans.innerHTML = ``;
    for (let option in options){
        ans.innerHTML += `<option>${options[option]}</option>`;
    }

    ans.value = ``;
}

function checkAns(){
    if (ans.value === data[`answers`][data[`questions`].indexOf(question.innerText)]){
        result.style.color = `lime`;

        result.innerText = data[`correct`][pickRandom(0, 5)];
    }
    else{
        result.style.color = `red`;

        result.innerText = 
        `Incorrect Answer\nCorrect Answer: ${data[`answers`][data[`questions`].indexOf(question.innerText)]}`;
    }
    
    question.innerText = 
    data[`questions`][pickRandom(0, (data[`questions`].length - 1))];

    setOptions(data[`choices`][data[`questions`].indexOf(question.innerText)]);
}

enter.onclick = checkAns;