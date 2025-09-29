const toast = document.querySelectorAll(".toast");

window.addEventListener("online", function () {
  document.getElementById("success").style.display= 'grid';
});

window.addEventListener("offline", function () {
document.getElementById("error").style.display= 'grid';
});

toast.forEach((i) => {
  i.addEventListener("click", function (e) {
    if (e.target.classList.contains("close")) {
      i.style.display = "none";
    }
  });
});
