function validateForm() {
    let name = document.forms["checkout-calculator"]["name"].value;
    document.forms["checkout-calculator"]["name"].value=name.trim();
    if (name.trim() === "") {
        alert("Name is empty");
        return false;
    }

    return true;
}