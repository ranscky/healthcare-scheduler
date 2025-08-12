// Handle form submission
document.getElementById('appointmentForm').addEventListener('submit', async function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const specialty = document.getElementById('specialty').value;

  try {
    const response = await fetch('http://localhost:3000/appointments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, date, time, specialty }),
    });

    if (response.ok) {
      alert('Appointment submitted successfully!');
      this.reset(); // Reset form
    } else {
      const error = await response.json();
      alert(`Error: ${error.error}`);
    }
  } catch (error) {
    console.error('Error submitting appointment:', error);
    alert('Failed to submit appointment.');
  }
});

// Fetch and display appointments on the Provider Dashboard
async function loadAppointments() {
  try {
    const response = await fetch('http://localhost:3000/appointments');
    const appointments = await response.json();

    const appointmentsList = document.getElementById('appointmentsList');
    appointmentsList.innerHTML = '<h3 class="text-lg font-semibold mb-4">Upcoming Appointments</h3>';

    const ul = document.createElement('ul');
    ul.className = 'space-y-4';
    appointments.forEach(appointment => {
      const li = document.createElement('li');
      li.className = 'p-4 border rounded-lg';
      li.innerHTML = `
        <p><strong>Name:</strong> ${appointment.name}</p>
        <p><strong>Date:</strong> ${appointment.date}</p>
        <p><strong>Time:</strong> ${appointment.time}</p>
        <p><strong>Specialty:</strong> ${appointment.specialty}</p>
      `;
      ul.appendChild(li);
    });
    appointmentsList.appendChild(ul);
  } catch (error) {
    console.error('Error loading appointments:', error);
    alert('Failed to load appointments.');
  }
}

// Load appointments when the Provider Dashboard is accessed
document.addEventListener('DOMContentLoaded', () => {
  if (window.location.hash === '#provider-dashboard') {
    loadAppointments();
  }
  // Reload appointments when navigating to the dashboard
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#provider-dashboard') {
      loadAppointments();
    }
  });
});