function sendReset() {
    const email = document.getElementById("email").value;

    fetch("http://localhost:8080/api/users/forgot", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: email }) // ✅ MUST BE JSON
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "SUCCESS") {
            alert("Reset token generated:\n" + data.token);

            // redirect to reset page with token
            window.location.href = 
              "/reset.html?token=" + data.token;
        } else {
            document.getElementById("msg").innerText = data.message;
        }
    })
    .catch(err => {
        console.error(err);
        alert("Server error");
    });
}
