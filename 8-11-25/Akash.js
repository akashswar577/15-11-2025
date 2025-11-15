// Sticky Navbar
window.addEventListener("scroll", () => {
    const nav = document.getElementById("navbar");
    if (window.scrollY > 10) nav.classList.add("shadow-lg");
    else nav.classList.remove("shadow-lg");
});

// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
});

// Form Validation
const form = document.getElementById("contactForm");
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const msgBox = document.getElementById("formMsg");

        if (name === "" || email === "" || message === "") {
            msgBox.textContent = "All fields are required!";
            msgBox.className = "text-red-600";
            return;
        }

        if (!email.includes("@")) {
            msgBox.textContent = "Invalid email address!";
            msgBox.className = "text-red-600";
            return;
        }

        msgBox.textContent = "Message sent successfully!";
        msgBox.className = "text-green-600";
        form.reset();
    });
}



  <script>
    // JavaScript Form Validation
    function validateForm(event) {
      event.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();
      const errorMsg = document.getElementById("error-msg");

      // Check for empty fields
      if (!name || !email || !subject || !message) {
        errorMsg.textContent = "All fields are required!";
        errorMsg.classList.remove("hidden");
        return;
      }

      // Email format validation
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!emailPattern.test(email)) {
        errorMsg.textContent = "Please enter a valid email address.";
        errorMsg.classList.remove("hidden");
        return;
      }

      // Success: Hide error and show success alert
      errorMsg.classList.add("hidden");
      alert("Form submitted successfully!");
    }
  </script>