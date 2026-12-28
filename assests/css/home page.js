document.getElementById("welcomeForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("userName").value.trim();

    let message = document.getElementById("welcomeMessage");

    if (name === "") {
        message.innerHTML = "Please enter your name first!";
    } 
    else {
        message.innerHTML = "Welcome to BidSpirit, " + name + "!";
    }

});