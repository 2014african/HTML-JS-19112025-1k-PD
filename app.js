// your code goes here
// let
// const
// document.getElementById
// value
// addEventListener
// click
// function
// innerHTML
// li = document.createElement('li')
// li.innerHTML = some text;
// list.appendChild(li)

const kermenaMasa = document.getElementById("masa");
const kermenaGarums = document.getElementById("garums");
const outputText = document.getElementById("output");
const button = document.getElementById("button");
let rezultats = 0;

button.addEventListener("click", indeksaCalc);

function indeksaCalc() {
  rezultats = kermenaMasa.value / ((kermenaGarums.value / 100) * 2);
  console.log(rezultats);

  if ((rezultats < 18, 5)) {
    outputText.innerHTML = "Nepietiekama kermena masa";
  } else if (rezultats > 18,5 && rezultats < 25) {
    outputText.innerHTML = "Normala kermena masa";
  }
}
