// Wait until the DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  // Select all delete icons
  const deleteIcons = document.querySelectorAll(".bi-trash");
  const editIcons = document.querySelectorAll(".bi-pencil-square");

  // Handle Delete
  deleteIcons.forEach(icon => {
    icon.addEventListener("click", function () {
      const card = icon.closest(".card");

      // Add fade-out animation
      card.style.transition = "opacity 0.4s ease";
      card.style.opacity = "0";

      // Remove card after animation
      setTimeout(() => card.remove(), 400);
    });
  });

  // Handle Edit
  editIcons.forEach(icon => {
    icon.addEventListener("click", function () {
      window.location.href = "editprogram.html"; // redirect to edit page
    });
  });
});


// speaker.js
document.getElementById("ticketsSoldCount").textContent = 389;

