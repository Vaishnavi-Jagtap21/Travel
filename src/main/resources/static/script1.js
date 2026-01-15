// GSAP animation
gsap.from(".login-card", {
    scale: 0.9,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
});

document.getElementById("authForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("http://localhost:8080/api/users/auth", {   // ✅ FIX HERE
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(data => {
		if (data.status === "SUCCESS") {
		    localStorage.setItem("userId", data.userId); // 🔥 ADD THIS
		    alert("Login successful");
		    window.location.href = "index.html";
			
		}

        else if (data.status === "WRONG_PASSWORD") {
            alert("Incorrect password");
        }
        else if (data.status === "NO_ACCOUNT") {
            if (confirm("Account not found. Create new account?")) {
                window.location.href = "register.html";
            }
        }
        else {
            alert("Unexpected response");
        }
    })
    .catch(err => {
        console.error(err);
        alert("Server error");
    });
});
