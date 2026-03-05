var countEl = document.getElementById("count-el");
var count = 0;
var saveNumber = document.getElementById("savenumber");

function increment() {
  count += 1;
  countEl.textContent = count;
}

function save() {
  let savecount = count + " - ";
  entries.textContent += savecount;
  countEl.textContent = 0;
  count = 0;
}
