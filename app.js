document.getElementById('appointmentForm').addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent form submission

    // Get form values
    const name = document.getElementById('name').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const specialty = document.getElementById('specialty').value;

    // Log form data (for static demo purposes)
    console.log('New Appointment:', {
        name,
        date,
        time,
        specialty
    });

    // Show confirmation (could be replaced with a modal in the future)
    alert('Appointment submitted successfully!');

    // Reset form
    this.reset();
});