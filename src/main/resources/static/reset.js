const token = new URLSearchParams(window.location.search).get("token");

function resetPassword() {
    const password = document.getElementById("newPassword").value;
    const token = new URLSearchParams(window.location.search).get("token");

    fetch("http://localhost:8080/api/users/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        if (data.status === "SUCCESS") {
            window.location.href = "auth.html";
        }
    })
    .catch(err => {
        console.error(err);
        alert("Server error");
    });
}
