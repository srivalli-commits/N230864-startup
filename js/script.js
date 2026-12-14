// Contact Form Submission

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your enquiry has been submitted successfully.");

    contactForm.reset();

});