const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    mainNav.classList.toggle("open");
    const open = mainNav.classList.contains("open");
    menuButton.setAttribute("aria-expanded", open);
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    menuCards.forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

const orderDialog = document.getElementById("orderDialog");
const dialogName = document.getElementById("dialogName");
const dialogDescription = document.getElementById("dialogDescription");
const dialogPrice = document.getElementById("dialogPrice");
const confirmOrder = document.getElementById("confirmOrder");
const cancelOrder = document.getElementById("cancelOrder");
let currentItem = null;

document.querySelectorAll(".order-button").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".menu-card");
    currentItem = {
      name: card.querySelector("h3").textContent,
      description: card.querySelector("p").textContent,
      price: card.querySelector(".card-bottom span").textContent
    };

    dialogName.textContent = currentItem.name;
    dialogDescription.textContent = currentItem.description;
    dialogPrice.textContent = currentItem.price;
    orderDialog.showModal();
  });
});

if (cancelOrder) {
  cancelOrder.addEventListener("click", () => orderDialog.close());
}

if (confirmOrder) {
  confirmOrder.addEventListener("click", () => {
    console.log(currentItem);
    orderDialog.close();
  });
}

const contactForm = document.getElementById("contactForm");
const formErrors = document.getElementById("formErrors");
const contactWrap = document.getElementById("contactWrap");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const errors = [];

    if (!name.value.trim()) errors.push("Name is required.");
    if (!email.value.trim()) {
      errors.push("Email is required.");
    } else if (!email.checkValidity()) {
      errors.push("Enter a valid email address.");
    }
    if (!message.value.trim()) errors.push("Message is required.");

    if (errors.length > 0) {
      formErrors.innerHTML = "<ul>" + errors.map(error => "<li>" + error + "</li>").join("") + "</ul>";
      return;
    }

    contactWrap.innerHTML = '<div class="sent-banner"><h2>Message Sent</h2><p>Thanks! We will get back to you soon.</p></div>';
  });
}