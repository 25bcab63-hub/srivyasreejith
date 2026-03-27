// Button alert
function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const button = document.getElementById("submit-btn");

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const formData = new FormData(form);

        button.disabled = true;
        button.innerText = "Sending...";

        try {
            const response = await fetch("http://localhost:3000/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    message: formData.get("message")
                })
            });

            if (response.ok) {
                status.textContent = "✅ Message sent successfully!";
                status.style.color = "green";
                form.reset();
            } else {
                status.textContent = "❌ Failed to send message.";
                status.style.color = "red";
            }

        } catch (error) {
            status.textContent = "❌ Server error.";
            status.style.color = "red";
        }

        button.disabled = false;
        button.innerText = "Send Message";
    });

});