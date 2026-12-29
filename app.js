
function toggleMenu() {

    const menu = document.getElementById("menu");

    menu.classList.toggle("show");

}


function openPage(page) {

    const section = document.getElementById(page);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


function showMessage(name) {

    alert(
        name +
        " feature will be available soon!"
    );

}


document.querySelectorAll(".menu a").forEach(link => {

    link.addEventListener("click", function() {

        document.getElementById("menu")
            .classList.remove("show");

    });

});
