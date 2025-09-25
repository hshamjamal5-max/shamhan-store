document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const username = document.getElementById("username");
  const password = document.getElementById("password");

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.textContent = "👁 Show";
  toggleBtn.style.marginLeft = "10px";
  password.insertAdjacentElement("afterend", toggleBtn);


  toggleBtn.addEventListener("click", () => {
    if (password.type === "password") {
      password.type = "text";
      toggleBtn.textContent = " Hide";
    } else {
      password.type = "password";
      toggleBtn.textContent = "👁 Show";
    }
  });

  form.addEventListener("submit", (e) => {
    if (username.value.trim() === "" || password.value.trim() === "") {
      e.preventDefault();
      alert("الرجاء إدخال اسم المستخدم وكلمة المرور.");
    } else {
      alert(`جاري تسجيل الدخول، ${username.value}`);
    }
  });
});
