const grid = document.querySelector("#grid");
function createGrid(size) {
    const cellSize = 960 / size;
    for (let x = 0; x < size * size; x++) {
        let div = document.createElement("div");
        div.style.width = `${cellSize}px`;
        div.style.height = `${cellSize}px`;
        div.style.border = `1px solid black`;
        div.style.boxSizing = "border-box";
        div.addEventListener("mouseenter", () => { div.style.backgroundColor = "black"; })
        grid.appendChild(div)
    }
}
const button = document.querySelector("button");
const input = document.querySelector("input");
function buttonOnClick() {

}
createGrid(16);