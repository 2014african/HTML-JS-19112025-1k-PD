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

button.addEventListener("click", indeksaCalc);

function indeksaCalc() {
  let rezultats = 0;

  rezultats = kermenaMasa.value / ((kermenaGarums.value / 100) * 2);
  //   console.log(rezultats);

  if (rezultats < 18.5) {
    outputText.innerHTML =
      "Jūsu masa ir: " + rezultats + " (Nepietiekama kermena masa)";
  } else if (rezultats > 18.5 && rezultats < 25) {
    outputText.innerHTML =
      "Jusu masa ir: " + rezultats + " (Normala kermena masa)";
  } else if (rezultats >= 25 && rezultats < 30) {
    outputText.innerHTML =
      "Jusu masa ir: " + rezultats + " (Lieka kermena masa)";
  } else {
    outputText.innerHTML = "Jusu masa ir: " + rezultats + " (Aptaukošanās)";
  }
}
