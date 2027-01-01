// Mobile Navigation

const menuIcon = document.getElementById("menuIcon");

const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close menu after clicking a navigation link

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// Footer year

const currentYear = new Date().getFullYear();

document.querySelector("footer p").innerHTML =
    `© ${currentYear} Seelam Anil Reddy. All Rights Reserved.`;