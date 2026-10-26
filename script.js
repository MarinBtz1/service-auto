const form = document.getElementById("formProgramare");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const nume = document.getElementById("nume").value;
    const data = document.getElementById("data").value;
    document.getElementById("mesaj").textContent =
      "Mulțumim, " + nume + "! Programarea pentru " + data + " a fost înregistrată.";
    form.reset();
  });
}
// Calculul notei medii din pagina de recenzii
const recenzii = document.querySelectorAll(".recenzie");
if (recenzii.length > 0) {
  let suma = 0;
  recenzii.forEach(function (r) { suma += Number(r.dataset.nota); });
  document.getElementById("medie").textContent = (suma / recenzii.length).toFixed(1);
}
