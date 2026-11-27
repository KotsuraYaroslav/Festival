const bookingForm = document.querySelector('#booking-form');

if (bookingForm) {
  const ticketInputs = bookingForm.querySelectorAll('input[name="ticket"]');
  const summaryTicket = document.querySelector('#summary-ticket');

  function updateSelectedTicket() {
    const selectedTicket = Array.from(ticketInputs).find(input => input.checked);

    ticketInputs.forEach(input => {
      input.parentElement.classList.toggle('selected', input.checked);
    });

    if (selectedTicket && summaryTicket) {
      summaryTicket.textContent = selectedTicket.dataset.name;
    }
  }

  ticketInputs.forEach(input => input.addEventListener('change', updateSelectedTicket));
  updateSelectedTicket();
}
