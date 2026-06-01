const grid = document.querySelector("#grid");
let width1 = 0;
function createGrid(size) {
    width1 = size;
    const cellSize = 960 / size;
    for (let x = 0; x < size * size; x++) {
        let div = document.createElement("div");
        div.style.width = `${cellSize}px`;
        div.style.height = `${cellSize}px`;
        div.style.border = `1px solid black`;
        div.style.boxSizing = "border-box";
        div.setAttribute("class", "box")
        div.addEventListener("mouseenter", () => { div.style.backgroundColor = "black"; })
        grid.appendChild(div)
    }
}
const button = document.querySelector("#enter");
const input = document.querySelector("input");
function buttonOnClick(event) {
    let text = input.value;
    if (text < 100 && text > 0) {
        input.value = "";
        grid.innerHTML = "";
        createGrid(text);
    }
}
button.addEventListener("click", buttonOnClick);
createGrid(16);
