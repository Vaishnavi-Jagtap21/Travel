const userId = localStorage.getItem("userId");

if (!userId) {
    alert("Please login first");
    window.location.href = "auth.html";
}

fetch(`http://localhost:8080/api/bookings/user/${userId}`)
    .then(res => res.json())
    .then(bookings => {

        const list = document.getElementById("bookingList");
        list.innerHTML = "";

        if (bookings.length === 0) {
            list.innerHTML = "<li>No bookings found</li>";
            return;
        }

        bookings.forEach(b => {
            const li = document.createElement("li");
            li.innerHTML = `
                <strong>${b.place}</strong><br>
                Status: ${b.bookingStatus}<br>
                People: ${b.numberOfPeople}
            `;
            list.appendChild(li);
        });
    })
    .catch(err => {
        console.error(err);
        alert("Failed to load bookings");
    });
	fetch("http://localhost:8080/api/bookings/user/" + localStorage.getItem("userId"))
	  .then(res => res.json())
	  .then(bookings => {
	    const container = document.getElementById("bookingList");
	    container.innerHTML = "";

	    if (bookings.length === 0) {
	      container.innerHTML = "<p>No bookings found.</p>";
	      return;
	    }

	    bookings.forEach(b => {
	      const card = document.createElement("div");
	      card.className = "booking-card";

	      card.innerHTML = `
	        <div class="booking-content">
	          <h3>${b.place}</h3>
	          <p><strong>People:</strong> ${b.numberOfPeople}</p>
	          <p><strong>Booking ID:</strong> ${b.id}</p>
	          <span class="status">${b.bookingStatus}</span>
	        </div>
	      `;

	      container.appendChild(card);
	    });

	    // GSAP animation
	    gsap.from(".booking-card", {
	      opacity: 0,
	      y: 40,
	      duration: 0.8,
	      stagger: 0.15,
	      ease: "power3.out"
	    });
	  });
