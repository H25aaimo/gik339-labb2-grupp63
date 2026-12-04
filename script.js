// Uppgift 4 - Skapa variabler

// 1. Hämta checkboxen
const checkbox = document.getElementById("divStyle");

// 2. Hämta alla textfält
const textfields = document.getElementsByClassName("textfield");

// 3. Hämta knappen
const button = document.querySelector("#removeBtn");

// 4. Hämta div-elemntet
const outputDiv = document.getElementById("output");

// Uppgift 5 - Skapa en fördefinierad funktion
function handleInput(event) {
  console.log(event.target);

  if (event.target.id === "content") {
    outputDiv.textContent = event.target.value;
  }
}

// Uppgift 6 - Eventlyssnare till checkboxen
checkbox.addEventListener("change", function () {
  outputDiv.style.backgroundColor = textfields[0].value;
});

// Eventlyssnare till textfälten
for (let i = 0; i < textfields.length; i++) {
  textfields[i].addEventListener("input", handleInput);
  textfields[i].addEventListener("blur", handleInput);
}

// Eventlyssnare till knappen
button.addEventListener("click", function () {
  outputDiv.remove();
});
