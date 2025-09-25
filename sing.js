document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // منع إعادة تحميل الصفحة

        // أخذ القيم من الحقول
        const fullname = document.getElementById("fullname").value.trim();
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        // التحقق من أن جميع الحقول ممتلئة
        if (!fullname || !username || !email || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        // التحقق من تطابق كلمة المرور
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // يمكن هنا إضافة حفظ البيانات في localStorage أو قاعدة بيانات
        localStorage.setItem("username", username);
        localStorage.setItem("email", email);

        // تحويل المستخدم إلى الصفحة الرئيسية
        window.location.href = "index.html";
    });
});
