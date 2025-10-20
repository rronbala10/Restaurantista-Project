document.addEventListener("DOMContentLoaded", () => {
  const leftArrow = document.querySelector(".left-arrow-testimonial");
  const rightArrow = document.querySelector(".right-arrow-testimonial");
  const dotsContainer = document.querySelector(".carousel-indicators");

  let currentIndex = 0;
  let testimonialsData = [];

  fetch("js/testimonials.json")
    .then((response) => response.json())
    .then((data) => {
      testimonialsData = data;
      createDots(testimonialsData.length);
      updateTestimonials(testimonialsData, currentIndex);
    })
    .catch((error) => console.error("Error fetching testimonials:", error));

  function createDots(numDots) {
    dotsContainer.innerHTML = "";

    for (let i = 0; i < numDots; i++) {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      if (i === 0) {
        dot.classList.add("active");
      }
      dotsContainer.appendChild(dot);
    }

    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        currentIndex = index;
        updateTestimonials(testimonialsData, currentIndex);
        updateDots(currentIndex);
      });
    });
  }

  function updateTestimonials(testimonials, index) {
    const cardElements = [
      {
        container: document.querySelector(".testimonial-card-first"),
        data: testimonials[index % testimonials.length],
      },
      {
        container: document.querySelector(".testimonial-card-middle"),
        data: testimonials[(index + 1) % testimonials.length],
      },
      {
        container: document.querySelector(".testimonial-card-third"),
        data: testimonials[(index + 2) % testimonials.length],
      },
    ];

    cardElements.forEach((card) => {
      const { container, data } = card;
      container.querySelector(".testimonial-image img").src = data.image;
      container.querySelector(".testimonial-name").textContent = data.name;
      container.querySelector(".testimonial-role").textContent = data.role;
      container.querySelector(".testimonial-text").textContent = data.text;
    });
  }

  function updateDots(index) {
    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot, i) => {
      dot.classList.remove("active");
      if (i === index) {
        dot.classList.add("active");
      }
    });
  }

  leftArrow.addEventListener("click", () => {
    currentIndex =
      currentIndex > 0 ? currentIndex - 1 : testimonialsData.length - 1;
    updateTestimonials(testimonialsData, currentIndex);
    updateDots(currentIndex);
  });

  rightArrow.addEventListener("click", () => {
    currentIndex =
      currentIndex < testimonialsData.length - 1 ? currentIndex + 1 : 0;
    updateTestimonials(testimonialsData, currentIndex);
    updateDots(currentIndex);
  });
});


async function add(){
  try {
    
  } catch (error) {
    
  }
}

payButton.addEventListener("click", function () {
  paymentModal.style.display = "flex";
});

window.onclick = function (event) {
  if (event.target == paymentModal) {
    paymentModal.style.display = "none";
  }
};

const paymentForm = document.getElementById("payment-form");

paymentForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const cardNumber = document.getElementById("card-number").value;
  const expirationDate = document.getElementById("expiration-date").value;
  const cvv = document.getElementById("cvv").value;

  const cardNumberRegex = /^[0-9]{16}$/;
  if (!cardNumberRegex.test(cardNumber.replace(/\s+/g, ""))) {
    alert("Please enter a valid 16-digit card number.");
    return;
  }
  const expirationDateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;

  if (!expirationDateRegex.test(expirationDate)) {
    alert("Please enter a valid expiration date (MM/YY)");
    return;
  }

  const cvvRegex = /^[0-9]{3}$/;

  if (!cvvRegex.test(cvv)) {
    alert("Please enter a valid 3-digit CVV");
    return;
  }

  showSuccessModal();

  paymentModal.style.display = "none";
});

const cardNumberInput = document.getElementById("card-number");
cardNumberInput.addEventListener("input", function (event) {
  let input = event.target.value.replace(/\D/g, ""); // i fshien te gjita karakteret qe nuk jane numra
  input = input.substring(0, 16); //e limiton userin te shenoj maximumi deri ne 16 karaktere

  const formattedCardNumber = input.match(/.{1,4}/g)?.join(" ") || input; //qdo 4 numra e shton nje hapesire
  event.target.value = formattedCardNumber;
});

const expirationDateInput = document.getElementById("expiration-date");
expirationDateInput.addEventListener("input", function (e) {
  let input = e.target.value.replace(/\D/g, "");
  input = input.substring(0, 4);

  if (input.length >= 3) {
    e.target.value = `${input.substring(0, 2)}/${input.substring(2)}`;
  } else {
    e.target.value = input;
  }
});

function showSuccessModal() {
  successModal.style.display = "flex";
  clearCartItems();

  setTimeout(function () {
    successModal.style.display = "none";
  }, 5000);
}

function clearCartItems() {
  localStorage.removeItem("cart");
  updateCartBadge();
  renderInvoice();
}
