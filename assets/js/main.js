
const inputs = document.querySelectorAll(".form-control");
const bookMarkForm = document.querySelector(".bookmark-form");
const sitesData = document.querySelector(".sitesData");
const deleteAllBtn = document.querySelector(".delete-all");
const searchInput = document.querySelector(".searchInput");
let sites = JSON.parse(localStorage.getItem("sites") || "[]");
if (!Array.isArray(sites)) {
    sites = [];
    localStorage.setItem("sites", JSON.stringify(sites));
}


const validateSiteName = () => {
    const regex = /^[A-Z][A-Za-z]{2,12}$/; 
    if (!regex.test(inputs[0].value)) {
        inputs[0].classList.add("is-invalid");
        inputs[0].classList.remove("is-valid");
        document.querySelector(".nameError").textContent = "Invalid site name";
        return false;
    } else {
        inputs[0].classList.add("is-valid");
        inputs[0].classList.remove("is-invalid");
        document.querySelector(".nameError").textContent = "";
        return true;
    }
};

const validateSiteURL = () => {
    const regex = /^(https?:\/\/)?([\w\-])+\.{1}([a-zA-Z]{2,63})([\/\w\-.]*)*\/?$/;
    if (!regex.test(inputs[1].value)) {
        inputs[1].classList.add("is-invalid");
        inputs[1].classList.remove("is-valid");
        document.querySelector(".urlError").textContent = "Invalid URL";
        return false;
    } else {
        inputs[1].classList.add("is-valid");
        inputs[1].classList.remove("is-invalid");
        document.querySelector(".urlError").textContent = "";
        return true;
    }
};

const validateUserEmail = () => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(inputs[2].value)) {
        inputs[2].classList.add("is-invalid");
        inputs[2].classList.remove("is-valid");
        document.querySelector(".emailError").textContent = "Invalid email";
        return false;
    } else {
        inputs[2].classList.add("is-valid");
        inputs[2].classList.remove("is-invalid");
        document.querySelector(".emailError").textContent = "";
        return true;
    }
};

const validateUserPassword = () => {
    const regex = /^.{6,20}$/; 
    if (!regex.test(inputs[3].value)) {
        inputs[3].classList.add("is-invalid");
        inputs[3].classList.remove("is-valid");
        document.querySelector(".passError").textContent = "Password must be 6-20 chars";
        return false;
    } else {
        inputs[3].classList.add("is-valid");
        inputs[3].classList.remove("is-invalid");
        document.querySelector(".passError").textContent = "";
        return true;
    }
};

inputs[0].addEventListener("input", validateSiteName);
inputs[1].addEventListener("input", validateSiteURL);
inputs[2].addEventListener("input", validateUserEmail);
inputs[3].addEventListener("input", validateUserPassword);

const displaySites = (array = sites) => {

    const result = array.map((site, index) =>
        `<tr>
            <td>${index}</td>
            <td>${site.name}</td>
            <td>${site.url}</td>
            <td>${site.email}</td>
            <td><a href='./details.html?id=${index}'>Details</a></td>
            <td><button onclick="deleteSite(${index})" class="btn btn-outline-danger">Delete</button></td>
        </tr>`
    );
    sitesData.innerHTML = result.join("");
};

bookMarkForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateSiteName() || !validateSiteURL() || !validateUserEmail() || !validateUserPassword()) return;

    const site = {
        name: inputs[0].value,
        url: inputs[1].value,
        email: inputs[2].value,
        password: inputs[3].value
    };

    sites.push(site);
    localStorage.setItem("sites", JSON.stringify(sites));
    displaySites();

    bookMarkForm.reset();
    inputs.forEach(input => input.classList.remove("is-valid", "is-invalid"));
});

window.deleteSite = (index) => {
    sites.splice(index, 1);
    localStorage.setItem("sites", JSON.stringify(sites));
    displaySites();
};

deleteAllBtn.addEventListener("click", () => {

    sites = [];
    localStorage.removeItem("sites");
    displaySites();
});

searchInput.addEventListener("input", () => {
    const filterText = searchInput.value.toLowerCase();
    const filteredSites = sites.filter(site => site.name.toLowerCase().includes(filterText));
    displaySites(filteredSites);
});


displaySites();
