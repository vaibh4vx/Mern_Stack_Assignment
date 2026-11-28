
let form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let eventName = document.getElementById("event").value;

    let year = document.querySelector('input[name="year"]:checked');

    let message = document.getElementById("message");

    if (name == "" || email == "" || mobile == "" ||
        eventName == "" || year == null) {

        message.innerHTML = "Please fill all the fields!";
        message.style.color = "red";

    } else {

        message.innerHTML = "Registration successful for " + name;
        message.style.color = "green";

    }

});
