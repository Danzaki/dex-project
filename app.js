function swap() {
  let amount = document.querySelector("input").value;
  let from = document.querySelectorAll("select")[0].value;
  let to = document.querySelectorAll("select")[1].value;
  alert(`Swapped ${amount} ${from} to ${to} (demo)`);
}
