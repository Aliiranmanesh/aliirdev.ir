// ۱) سال جاری را در فوتر می‌نویسد
document.getElementById("year").textContent = new Date().getFullYear();

// ۲) دکمهٔ «برگشت به بالا» را وقتی کاربر پایین رفت نشان می‌دهد
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    toTop.style.display = "block";
  } else {
    toTop.style.display = "none";
  }
});
