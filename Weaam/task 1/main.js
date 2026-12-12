const filterButtons = document.querySelectorAll("[data-filter]");
const panes = document.querySelectorAll("[data-pane]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      btn.classList.remove("btn-primary");
      btn.classList.add("btn-link");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.remove("btn-link");
    button.classList.add("btn-primary");
    button.setAttribute("aria-pressed", "true");

    panes.forEach((pane) => {
      pane.classList.toggle("d-none", pane.dataset.pane !== filter);
    });
  });
});

const joinForm = document.getElementById("joinForm");
const formMessage = document.getElementById("formMessage");

joinForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!joinForm.checkValidity()) {
    joinForm.classList.add("was-validated");
    formMessage.textContent = "";
    return;
  }

  formMessage.textContent =
    "Thank you for registering! We'll contact you soon.";
  joinForm.reset();
  joinForm.classList.remove("was-validated");
});
