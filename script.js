const btn = document.getElementById("greetbtn");

btn.addEventListener("click", () => {
  let header = document.getElementById("greetheader");
  let headerText = header.innerText;
  let userName = document.getElementById("username").value;
  header.innerText = headerText + "," + " " + userName;
});

let redBox = document.getElementById("box-1");
redBox.addEventListener("click", () => {
  redBox.style.backgroundColor = "red";
});

let blueBox = document.getElementById("box-2");
blueBox.addEventListener("click", () => {
  blueBox.style.backgroundColor = "blue";
});

let greenBox = document.getElementById("box-3");
greenBox.addEventListener("click", () => {
  greenBox.style.backgroundColor = "green";
});

let yellowBox = document.getElementById("box-4");
yellowBox.addEventListener("click", () => {
  yellowBox.style.backgroundColor = "yellow";
});
