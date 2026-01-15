function createBooking() {

    const userId = localStorage.getItem("userId");
    const place = document.getElementById("place").value;
    const people = document.getElementById("people").value;
    const msg = document.getElementById("msg");

    // 🔐 Check login
    if (!userId) {
        window.location.href = "auth.html";
        return;
    }

    // 📝 Validate input
    if (!place || !people) {
        msg.innerText = "Please fill all fields";
        msg.style.color = "red";
        return;
    }

    fetch(`http://localhost:8080/api/bookings/user/${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            place: place,
            numberOfPeople: Number(people)
        })
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("HTTP error " + res.status);
        }
        return res.json();
    })
    .then(() => {
        msg.style.color = "green";
        msg.innerText = "Booking successful!";
        document.getElementById("people").value = "";
    })
    .catch(err => {
        console.error("Booking error:", err);
        msg.style.color = "red";
        msg.innerText = "Booking failed. Please try again.";
    });
}
