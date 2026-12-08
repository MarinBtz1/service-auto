const form = document.getElementById("formProgramare");
if (form) {
  const campData = document.getElementById("data");
  const azi = new Date().toISOString().slice(0, 10);
  campData.min = azi; // calendarul nu mai permite zile din trecut
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const mesaj = document.getElementById("mesaj");
    if (campData.value < azi) {
      mesaj.style.color = "#b42318";
      mesaj.textContent = "Data programării nu poate fi în trecut.";
      return;
    }
    const nume = document.getElementById("nume").value;
    mesaj.style.color = "";
    mesaj.textContent = "Mulțumim, " + nume + "! Programarea pentru " + campData.value + " a fost înregistrată.";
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
