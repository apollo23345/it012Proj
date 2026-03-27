// Function to open the modal
function openModal() {
    document.getElementById('bookingModal').style.display = 'flex';
}

// Function to close the modal
function closeModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

// Close modal if user clicks outside of the content box
window.onclick = function(event) {
    let modal = document.getElementById('bookingModal');
    if (event.target == modal) {
        closeModal();
    }
}

// In your service.js, update the CALENDAR button click:
document.querySelector('.btn-calendar').addEventListener('click', () => {
    const name = document.querySelector('input[placeholder="name"]').value;
    const contact = document.querySelector('input[placeholder="Phone no / gmail"]').value;

    localStorage.setItem("customerName", name);
    localStorage.setItem("customerContact", contact);

    window.location.href = "calendar.html";
});