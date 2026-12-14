const profileForm = document.getElementById("profile-form");
const profileMessage = document.getElementById("profile-message");
function loadProfile() {
    const profile = JSON.parse(
        localStorage.getItem("foodieProfile")
    );
    if (profile) {
        document.getElementById("name").value = profile.name;
        document.getElementById("email").value = profile.email;
        document.getElementById("mobile").value = profile.mobile;
        document.getElementById("address").value = profile.address;
        document.getElementById("city").value = profile.city;
        document.getElementById("pincode").value = profile.pincode;
    }
}

profileForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const profile = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value.trim(),
        pincode: document.getElementById("pincode").value.trim()
    };
    localStorage.setItem(
        "foodieProfile",
        JSON.stringify(profile)
    );
    profileMessage.textContent = "Profile saved successfully!";
    profileMessage.style.color = "green";
});
loadProfile();