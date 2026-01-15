function register() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("http://localhost:8080/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("msg").innerText = data.message;

        if (data.status === "SUCCESS") {
            setTimeout(() => {
                window.location.href = "auth.html";
            }, 1500);
        }
    })
    .catch(err => {
        console.error(err);
        alert("Server error");
    });
}
