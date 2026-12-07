const welcomeButton = document.getElementById("welcome-btn");
const themeButton = document.getElementById("theme-btn");
const welcomeMessage = document.getElementById("welcome-message");

welcomeButton.addEventListener("click", function () {
  welcomeMessage.textContent = "أهلاً بيك! نتمنى لك رحلة ممتعة ومفيدة في عالم الإنترنت والمنصات الإلكترونية.";
});

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("alt-theme");
  themeButton.textContent = document.body.classList.contains("alt-theme")
    ? "إرجاع لون الخلفية"
    : "تغيير لون الخلفية";
});
