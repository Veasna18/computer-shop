const userIcon = document.getElementById("user-icon");
const authBox = document.getElementById("auth-box");
const aboutLink = document.getElementById("about-link");
const aboutFooter = document.getElementById("about-link-footer");
const aboutBox = document.getElementById("about-box");
const togglePass = document.getElementById("toggle-pass");
const passField = document.getElementById("pass-field");

userIcon.addEventListener("click", () => {
    if (authBox.style.display === "flex") {
        authBox.style.display = "none";
    } else {
        authBox.style.display = "flex";
        aboutBox.style.display = "none";
        setTimeout(() => {
            authBox.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 10);
    }
});

function toggleAbout() {
    if (aboutBox.style.display === "flex") {
        aboutBox.style.display = "none";
    } else {
        aboutBox.style.display = "flex";
        authBox.style.display = "none";
        setTimeout(() => {
            aboutBox.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 10);
    }
}

aboutLink.addEventListener("click", (e) => {
    e.preventDefault();
    toggleAbout();
});

if (aboutFooter) {
    aboutFooter.addEventListener("click", (e) => {
        e.preventDefault();
        toggleAbout();
    });
}

togglePass.addEventListener("click", () => {
    if (passField.type === "password") {
        passField.type = "text";
        togglePass.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        passField.type = "password";
        togglePass.classList.replace("fa-eye-slash", "fa-eye");
    }
});

const langSwitch = document.getElementById("lang-switch");

langSwitch.addEventListener("change", () => {

    if (langSwitch.value === "km") {

        alert("ភាសាខ្មែរ Coming Soon!");

    } else {

        alert("English Language Selected!");
    }
});