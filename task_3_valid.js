const form = document.getElementById("donationForm");
const inputs = form.querySelectorAll("input");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const amount = document.getElementById("amount");
const terms = document.getElementById("terms");

const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");

// Add focus highlighting
inputs.forEach((input) => {
  input.addEventListener("focus", () => {
    input.classList.add("highlight");
  });
  input.addEventListener("blur", () => {
    input.classList.remove("highlight");
  });
});

// Real-time validation
email.addEventListener("input", () => {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.classList.add("invalid");
  } else {
    email.classList.remove("invalid");
  }
});

phone.addEventListener("input", () => {
  if (!/^\d{11}$/.test(phone.value)) {
    phone.classList.add("invalid");
  } else {
    phone.classList.remove("invalid");
  }
});

fullName.addEventListener("input", () => {
  if (fullName.value.length < 3) {
    fullName.classList.add("invalid");
  } else {
    fullName.classList.remove("invalid");
  }
});

password.addEventListener("input", () => {
  if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}/.test(password.value)) {
    password.classList.add("invalid");
  } else {
    password.classList.remove("invalid");
  }
});

// Final form validation
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let messages = [];

  if (fullName.value.trim().length < 3) {
    messages.push("Full Name must be at least 3 characters.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    messages.push("Please enter a valid email address.");
  }

  if (!/^\d{11}$/.test(phone.value)) {
    messages.push("Phone number must be exactly 11 digits.");
  }

  if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}/.test(password.value)) {
    messages.push("Password must contain at least one uppercase letter, one lowercase letter, and one digit.");
  }

  if (!amount.value.trim()) {
    messages.push("Donation amount is required.");
  }

  if (!terms.checked) {
    messages.push("You must agree to the Terms & Conditions.");
  }

  if (messages.length > 0) {
    alert(messages.join("\n"));
  } else {
    alert("Thank you for your donation!");
    form.reset();
    inputs.forEach(input => input.classList.remove("invalid"));
  }
});
