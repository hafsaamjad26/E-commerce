const menuIcon = document.getElementById("menu-icon");
    const menu = document.getElementById("menu");

  
      menuIcon.addEventListener("click", () => {
      menu.classList.toggle("active");
      menuIcon.classList.toggle("fa-xmark"); // change icon to X
      menuIcon.classList.toggle("fa-bars");  // toggle hamburger
    });
  
    // const bar = document.getElementById("menu-icon");
    // const menu = document.getElementById("menu");
     // FAQ Toggle
document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const faqItem = button.parentElement;

    // close other open FAQs
    document.querySelectorAll(".faq-item").forEach(item => {
      if (item !== faqItem) {
        item.classList.remove("active");
      }
    });

    // toggle current FAQ
    faqItem.classList.toggle("active");
  });
});
// experiment
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent refresh

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("pass").value.trim();

    if (email !== "" && pass !== "") {
        // both fields filled → redirect
        window.location.href = "index.html";
    } else {
        alert("⚠️ Please enter both email and password");
    }
});

