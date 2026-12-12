document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("welcomeBtn");
    const message = document.getElementById("message");

    button.addEventListener("click", function () {
        message.textContent = "Congratulations! 🎉 Your first website is working!";
    });

});