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
const historyText = document.getElementById("Vesture");
const newHistory = document.createElement("li");
const newContent = document.createTextNode(indeksaCalc);

button.addEventListener("click", indeksaCalc);

function indeksaCalc() {
  let rezultats = 0;

  rezultats = kermenaMasa.value / ((kermenaGarums.value / 100) * 2);
  //   console.log(rezultats);

  if (rezultats < 18.5) {
    outputText.innerHTML =
      "Jūsu masa ir: " + rezultats.toFixed(1) + " (Nepietiekama kermena masa)";
  } else if (rezultats > 18.5 && rezultats < 25) {
    outputText.innerHTML =
      "Jusu masa ir: " + rezultats.toFixed(1) + " (Normala kermena masa)";
  } else if (rezultats >= 25 && rezultats < 30) {
    outputText.innerHTML =
      "Jusu masa ir: " + rezultats.toFixed(1) + " (Lieka kermena masa)";
  } else {
    outputText.innerHTML =
      "Jusu masa ir: " + rezultats.toFixed(1) + " (Aptaukošanās)";
  }

//   newHistory.appendChild(newContent);
//   const currentHistory = document.getElementById("Vesture");
//   document.body.insertBefore(newHistory, currentHistory);
}
