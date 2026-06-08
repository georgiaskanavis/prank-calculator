let strToDisplay = "";
let allowDot = true;
const operations = ["+", "-", "%", "/", "*", "=", "C", "AC"];

const allButtonsElm = document.querySelectorAll(".btn");
// console.log(allButtonsElm);

const displayElement = document.querySelector(".display");
// console.log(displayElement);

const buttonAction = (value) => {
  if (operations.includes(value)) {
    allowDot = true;
    // console.log("ALLOW DOT TRUE");
  }

  if (value === "=") {
    return displayTotal(strToDisplay);
  } else if (value === "AC") {
    strToDisplay = "";
    return display(strToDisplay);
  } else if (value === "C") {
    strToDisplay = strToDisplay.slice(0, -1);
    return display(strToDisplay);
  } else if (value === ".") {
    if (!allowDot) {
      return;
    }
    allowDot = false;
  }
  strToDisplay += value;
  display(strToDisplay);
};

allButtonsElm.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    console.log("click");
    const value = btn.innerText;
    buttonAction(value);
  });
});

// binding key events
document.addEventListener("keydown", (e) => {
  console.log(e.key);
  let value = e.key;

  if (
    e.code.includes("Digit") ||
    operations.includes(e.key) ||
    e.key === "Enter"
  ) {
    if (e.key === "Enter") {
      value = "=";
    }
    1;
    buttonAction(value);
  }
});

const display = (ttl) => {
  displayElement.innerText = ttl || "0.0";
};

const displayTotal = (str) => {
  // console.log(str);
  const xVal = randomValue();
  if (xVal) {
    console.log("prank");
    displayElement.classList.add("prank");
    audio.play();
  }

  const total = eval(str) + xVal;
  strToDisplay = total.toString() || "";
  display(strToDisplay);
};

const randomValue = () => {
  const num = Math.floor(Math.random() * 11);
  return num < 4 ? num : 0;
};

const audio = new Audio("./assets/aa.wav");
