const container = document.querySelector("#container");
const resizeButton = document.querySelector("#resize-button");

function createGrid(numberOfSquares) {
    container.replaceChildren();
   const boxSize = `${100 / numberOfSquares}%`;

for (let i= 0; i < numberOfSquares * numberOfSquares; i++) {
    const box = document.createElement("div");
    box.classList.add("box");
    box.style.setProperty("--box-size", boxSize);
    box.dataset.interactions = "0";

    box.addEventListener("mouseenter", () => {
    //const count = Math.min(Number(box.dataset.interactions) + 1, 10); // random colors, even ignoring visited boxes.
   const previousCount = Number(box.dataset.interactions);
if (previousCount >= 10) return;
   const count = previousCount + 1;
    box.dataset.interactions = count;
if (previousCount === 0) {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    box.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`; }
    box.style.opacity = count / 10;
   
    });
    container.appendChild(box);
 }   
}

   resizeButton.addEventListener("click", () => {
      const answer = prompt("How many squares per side for the new grid? (1-100)");

if (answer === null) return;
      const numberOfSquares = Number(answer);

if (!Number.isInteger(numberOfSquares) ||
      numberOfSquares < 1 ||
      numberOfSquares > 100)
   { alert ("Provide number from 1 to 100.");
      return;
   }

   createGrid(numberOfSquares);
   });
   createGrid(16);