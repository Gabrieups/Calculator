const myStorage = window.localStorage;
const historyBtn = document.getElementById('historyBtn');
const historyList = document.getElementById('historyList');

function saveHistory(digits, result){
    let history = JSON.parse(myStorage.getItem("history")) || [];
    let obj = {operation: digits, result: result.toString()};

    history.push(obj);

    myStorage.setItem("history", JSON.stringify(history));

    renderHistory();
}

function renderHistory(){
    historyList.innerHTML = '';

    let mathHistory = JSON.parse(myStorage.getItem("history")) || [];

    mathHistory.slice().reverse().forEach(math => {
        const element = document.createElement('a');
        element.setAttribute("onclick", `historyLink("${math.operation}")`);
        element.className = "listItem";
        element.innerHTML = `<p class="operation">${math.operation}</p>
                             <p class="result">${math.result
                                                    .replace('.',',')}</p>`;
        historyList.appendChild(element);
    })
}

function showHistory() {
    const section = document.querySelector(".historySection");

    if (!section.classList.contains("visibleHistory")) {
        section.style.display = "flex";
        requestAnimationFrame(() => {
            section.classList.add("visibleHistory");
        });
    } else {
        section.classList.remove("visibleHistory");

        setTimeout(() => {
            section.style.display = "none";
        }, 300);
    }
}

function clearHistory(){
    myStorage.removeItem("history");
    renderHistory();
}