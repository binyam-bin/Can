const holded = document.getElementById("holded");
const h = document.getElementById("h");

holded.addEventListener("touchstart", () => {
  holdTimeout = setTimeout(() => {
   window.location.href = "indexx.html";
  }, 5000);
});

