const optionInput = document.getElementById("optionInput");
const addBtn = document.getElementById("addBtn");
const optionList = document.getElementById("optionList");
const decideBtn = document.getElementById("decideBtn");
const result = document.getElementById("result");

let options = [];

function renderOptions() {
    optionList.innerHTML = "";

    options.forEach(function (option) {
        const li = document.createElement("li");
        li.textContent = option;
        optionList.appendChild(li);

    });
}

function addOption() {
    const text = optionInput.value.trim();
    
    if (text ==="") {
        return;
    }

    options.push(text);
    optionInput.value = "";
    optionInput.focus();
    renderOptions();

}

addBtn.addEventListener("click", addOption);

optionInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addOption();
    }
})

function decide() {
    if (options.length < 2) {
        result.textContent = "Add at least 2 options";
        return;
    }

    const randomIndex = Math.floor(Math.random() * options.length);
    result.textContent = options[randomIndex];

}

decideBtn.addEventListener("click", decide);


async function loadOptions() {
    try {
        const response = await fetch("http://localhost:3000/options");

        if(!response.ok) {
            throw new Error("Server error." + response.status);

        }

        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Could not load options", error);

    }
}


async function saveOption(text) {
    const response = await fetch("http://localhost:3000/options", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text })
    });
    return response.json();
}


