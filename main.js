const grid = document.querySelector("#grid");
let width = 0;
function createGrid(size) {
    width = size;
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
        width = text;
        createGrid(text);
    }
}
const clearButton = document.querySelector('#clear');
clearButton.addEventListener("click", () => {
    grid.innerHTML = "";
    createGrid(width);
})
button.addEventListener("click", buttonOnClick);
createGrid(16);
const buttons = document.querySelectorAll("button");
buttons.forEach(button1 => {
    button1.addEventListener("mouseenter", () => {
        button1.style.backgroundColor = "darkGrey";
    })
    button1.addEventListener("mouseleave", () => {
        button1.style.backgroundColor = "lightGrey";
    })
    button1.style.cursor = "pointer";
})