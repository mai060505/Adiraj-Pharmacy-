const form = document.getElementById("uploadForm");

form.addEventListener("submit", function(e){

e.preventDefault();

alert("✅ Prescription uploaded successfully! Our pharmacist will contact you shortly.");

form.reset();

});

const buttons = document.querySelectorAll(".product button");

buttons.forEach(button => {

button.addEventListener("click", () => {

alert("🛒 Product added to cart!");

});

});