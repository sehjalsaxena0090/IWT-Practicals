document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("reg-form");
  if (!form) { return; }
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thanks for registering for TechNova 2026!");
    form.reset();
  });
});
