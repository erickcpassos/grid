const widthRange = document.querySelector("#width")
const heightRange = document.querySelector("#height")
const numElementsInput = document.querySelector("#elements")
const gridDiv = document.querySelector("#grid")
const sizeInfo = document.querySelector("#size-info")
const maxDim = Math.min(400, screen.width-20);
const r = document.querySelector(":root")

let elemSize = 50
let width = 5
let height = 5
let numElements = 25

console.log(screen.width);

const updateInputs = () => {
    widthRange.value = width
    heightRange.value = height
}

const populateGrid = () => {
    gridDiv.innerHTML = ""
    for(let i = 0; i < numElements; i++) {
        const elem = document.createElement("div")
        elem.className = "element"
        gridDiv.appendChild(elem)
    }
}

const resizeGrid = (width, height) => {
    resizeElems();
    gridDiv.style.gridTemplateColumns = `repeat(${width}, ${elemSize}px)`
    gridDiv.style.gridTemplateRows = `repeat(${height}, ${elemSize}px)`
    sizeInfo.innerText = `Current grid: ${width} x ${height}`
}

const resizeGridToSquare = () => {
    const side = Math.ceil(Math.sqrt(numElements))
    width = side
    height = side
    resizeGrid(width, height)
}

const resizeElems = () => {
    maxSide = Math.max(width, height)
    const side = maxDim/maxSide;
    console.log(side);
    elemSize = side;
    r.style.setProperty("--element-size", side)
}

populateGrid()

numElementsInput.addEventListener("change", (e) => {
    numElements = numElementsInput.value
    widthRange.max = numElements
    populateGrid()
    resizeGridToSquare()
})

widthRange.addEventListener("input", (e) => {
    console.log(e.target.value);
    width = e.target.value
    height = Math.ceil(numElements/width)
    resizeGrid(width, height)
})

heightRange.addEventListener("input", (e) => {
    console.log(e.target.value);
    height = e.target.value
    width = Math.ceil(numElements/height)
    resizeGrid(width, height)
})