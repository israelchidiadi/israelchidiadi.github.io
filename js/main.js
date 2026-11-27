(function () {
  var WA = "233552029978";

  // Lightbox for the automation screenshots
  var box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<img alt="">';
  document.body.appendChild(box);
  var boxImg = box.querySelector("img");

  document.querySelectorAll("[data-lightbox]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      boxImg.src = img.src;
      boxImg.alt = img.alt;
      box.classList.add("open");
    });
  });
  box.addEventListener("click", function () { box.classList.remove("open"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") box.classList.remove("open");
  });

  // Contact form: opens WhatsApp with the message already typed
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements["name"].value.trim();
      var need = form.elements["need"].value;
      var msg = form.elements["message"].value.trim();
      var text =
        "Hello Israel, my name is " + name + ".\n" +
        "I need help with: " + need + ".\n" +
        (msg ? msg : "");
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    });
  }
})();
