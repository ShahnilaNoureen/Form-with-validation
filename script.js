const form = document.getElementById("myForm");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent form from submitting

  // Input values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Error elements
  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let phoneError = document.getElementById("phoneError");
  let passwordError = document.getElementById("passwordError");
  let confirmPasswordError = document.getElementById("confirmPasswordError");
  let successMsg = document.getElementById("successMsg");

  let isValid = true;

  // Name validation
  if (name === "") {
    nameError.style.display = "block";
    isValid = false;
  } else {
    nameError.style.display = "none";
  }

  // Email validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    emailError.style.display = "block";
    isValid = false;
  } else {
    emailError.style.display = "none";
  }

  // Phone validation
  let phonePattern = /^[0-9]{10}$/;
  if (!phone.match(phonePattern)) {
    phoneError.style.display = "block";
    isValid = false;
  } else {
    phoneError.style.display = "none";
  }

  // Password validation
  if (password.length < 6) {
    passwordError.style.display = "block";
    isValid = false;
  } else {
    passwordError.style.display = "none";
  }

  // Confirm Password validation
  if (password !== confirmPassword || confirmPassword === "") {
    confirmPasswordError.style.display = "block";
    isValid = false;
  } else {
    confirmPasswordError.style.display = "none";
  }

  // If all valid
  if (isValid) {
    successMsg.style.display = "block";
    form.reset(); // Reset form fields
    setTimeout(() => {
      successMsg.style.display = "none";
    }, 3000);
  }
});
