// GODZINY REZERWACJI 12-23

const bookingTime = document.getElementById("bookingTime");

if (bookingTime) {
  for (let i = 12; i <= 23; i++) {
    const option = document.createElement("option");

    option.value = `${i}:00`;
    option.textContent = `${i}:00`;

    bookingTime.appendChild(option);
  }
}

// BLOKADA 29.06

const bookingDate = document.getElementById("bookingDate");

if (bookingDate) {
  bookingDate.addEventListener("change", () => {
    const selectedDate = bookingDate.value;

    if (!selectedDate) return;

    const date = new Date(selectedDate);

    const day = date.getDate();
    const month = date.getMonth() + 1;

    if (day === 29 && month === 6) {
      alert(
        "29.06 jest całkowicie zajęty. Wybierz inny termin."
      );

      bookingDate.value = "";
    }
  });
}

// ANIMACJE

const revealElements = document.querySelectorAll(
  ".price-card, .contact-card, .form-box, .rules-box, .youtube-box"
);

revealElements.forEach((el) => {
  el.classList.add("reveal");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

document.querySelectorAll(".reveal").forEach((item) => {
  observer.observe(item);
});

// EFEKT GLOW ZA KURSOREM

document.addEventListener("mousemove", (e) => {
  const glow = document.querySelector(".cursor-glow");

  if (!glow) return;

  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// REZERWACJE

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const service =
      document.getElementById("bookingService").value;

    const date =
      document.getElementById("bookingDate").value;

    const time =
      document.getElementById("bookingTime").value;

    const instagram =
      document.getElementById("bookingInstagram").value;

    const email =
      document.getElementById("bookingEmail").value;

    const discord =
      document.getElementById("bookingDiscord").value;

    if (
      !service ||
      !date ||
      !time ||
      !instagram ||
      !email ||
      !discord
    ) {
      alert("Uzupełnij wszystkie pola.");
      return;
    }

    alert(
`Dziękuję za rezerwację!

Usługa: ${service}
Data: ${date}
Godzina: ${time}

Instagram: ${instagram}
Email: ${email}
Discord: ${discord}

Po podłączeniu Stripe nastąpi przekierowanie do płatności.`
    );
  });
}

// ZAMÓWIENIA

const orderForm = document.getElementById("orderForm");

if (orderForm) {
  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const service =
      document.getElementById("orderService").value;

    const instagram =
      document.getElementById("orderInstagram").value;

    const email =
      document.getElementById("orderEmail").value;

    const description =
      document.getElementById("orderDescription").value;

    if (
      !service ||
      !instagram ||
      !email ||
      !description
    ) {
      alert("Uzupełnij wszystkie pola.");
      return;
    }

    alert(
`Zamówienie zostało zapisane!

Usługa:
${service}

Instagram:
${instagram}

Email:
${email}

Opis:
${description}

Po podłączeniu Stripe nastąpi przekierowanie do płatności.`
    );
  });
}

console.log("FLUSH STUDIO LOADED");