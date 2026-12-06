function salamKaho() {
  var naam = document.getElementById("naam").value;
  if (naam === "") {
    document.getElementById("jawab").innerText = "Pehle naam likho!";
  } else {
    document.getElementById("jawab").innerText = "Salam " + naam + "!";
  }
}
