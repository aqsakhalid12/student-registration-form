const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e){

  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword =
    document.getElementById("confirmPassword").value;

  const phone = document.getElementById("phone").value.trim();
  const course = document.getElementById("course").value;
  const message = document.getElementById("message").value.trim();

  // Empty Fields Validation
  if(
    name === "" ||
    email === "" ||
    password === "" ||
    confirmPassword === "" ||
    phone === "" ||
    course === "" ||
    message === ""
  ){
    alert("Please fill all fields!");
    return;
  }

  // Password Match Validation
  if(password !== confirmPassword){
    alert("Passwords do not match!");
    return;
  }

  // Password Length Validation
  if(password.length < 6){
    alert("Password must be at least 6 characters!");
    return;
  }

  // Phone Number Validation
  const phonePattern = /^[0-9]{11}$/;

  if(!phonePattern.test(phone)){
    alert("Enter valid 11-digit phone number!");
    return;
  }

  // Gender Validation
  const gender =
    document.querySelector('input[name="gender"]:checked');

  if(!gender){
    alert("Please select gender!");
    return;
  }

  // Hobbies Validation
  const hobbies =
    document.querySelectorAll('input[type="checkbox"]:checked');

  if(hobbies.length === 0){
    alert("Please select at least one hobby!");
    return;
  }

  // Success Message
  successMessage.innerHTML =
    "✅ Registration Successful! Welcome " + name;

  // Reset Form
  form.reset();

});