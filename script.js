function requestFood(foodName) {

    const confirmation = confirm(
        "Do you want to request " + foodName + "?"
    );

    if (confirmation) {

        alert(
            "Your request for " + foodName +
            " has been received!"
        );

    } else {

        alert("Food request cancelled.");

    }
}

function donateNow() {
    alert("Thank you for supporting FoodBridge!");
}
const foodForm = document.getElementById("foodRequestForm");

foodForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const ngoName = foodForm.querySelector(
        'input[placeholder="Enter NGO name"]'
    ).value;

    const phone = foodForm.querySelector(
        'input[placeholder="Enter phone number"]'
    ).value;

    const quantity = foodForm.querySelector(
        'input[type="number"]'
    ).value;

    if (ngoName.trim() === "" || phone.trim() === "" || quantity === "") {
        alert("Please fill in all required details!");
        return;
    }

    if (!/^\d{10}$/.test(phone.trim())) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    if (Number(quantity) <= 0) {
        alert("Quantity must be greater than zero!");
        return;
    }

    alert("Food request submitted successfully!");

    foodForm.reset();

});
const donationForm = document.getElementById("donationForm");

donationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("donorName").value;
    const type = document.getElementById("donationType").value;
    const details = document.getElementById("donationDetails").value;

    if (name.trim() === "" || type === "" || details.trim() === "") {
        alert("Please fill in all details!");
        return;
    }

    alert("Thank you " + name + " for your " + type + " donation!");

    donationForm.reset();

});
const ngoForm = document.getElementById("ngoForm");

ngoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("ngoName").value;
    const email = document.getElementById("ngoEmail").value;
    const phone = document.getElementById("ngoPhone").value;

    if (!/^\d{10}$/.test(phone.trim())) {
        alert("Enter a valid 10-digit phone number!");
        return;
    }

    alert("Thank you " + name + "! NGO registration received.");

    ngoForm.reset();

});
function openDonation() {
    const box = document.getElementById("donationBox");

    box.hidden = false;

    box.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function openCenters() {
    document.getElementById("centers").scrollIntoView({
        behavior: "smooth"
    });
}

function openNGO() {
    const form = document.getElementById("ngoRegistration");

    form.hidden = false;

    form.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function openVolunteer() {
    const form = document.getElementById("volunteerRegistration");

    form.hidden = false;

    form.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function openContact() {
    const form = document.getElementById("foodRequestForm");

    form.hidden = false;

    form.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
const volunteerForm = document.getElementById("volunteerForm");

volunteerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const phone = volunteerForm.querySelector(
        'input[type="tel"]'
    ).value;

    if (!/^\d{10}$/.test(phone.trim())) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    alert("Thank you for joining FoodBridge as a volunteer!");

    volunteerForm.reset();

});