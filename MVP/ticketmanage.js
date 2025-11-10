// ticketmanage.js
document.addEventListener('DOMContentLoaded', () => {
  // Select all delete buttons
  const deleteButtons = document.querySelectorAll('.btn-dark-green');

  deleteButtons.forEach(button => {
    button.addEventListener('click', () => {
      const ticketCard = button.closest('.ticket-card-wrapper'); // find the related ticket card
      const ticketTitle = ticketCard.querySelector('.ticket-title').textContent;

      // Show a confirmation dialog
      const confirmDelete = confirm(`Are you sure you want to delete the ticket "${ticketTitle}"?`);
      if (confirmDelete) {
        ticketCard.remove(); // remove the ticket card from the page
        alert(`Ticket "${ticketTitle}" has been deleted.`);
      }
    });
  });
});
