// Firestore booking using modular SDK
import { db } from './firebase.js';
import { collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-firestore.js';

const formEl = document.getElementById('appointment-form');
const submitButtonEl = document.getElementById('book-appointment-button');

formEl.addEventListener('submit', async function(event) {
    event.preventDefault();
    const studentName = document.getElementById('student-name').value;
    const teacherName = document.getElementById('teacher-name').value;
    const appointmentDate = document.getElementById('appointment-date').value;
    const appointmentTime = document.getElementById('appointment-time').value;

    try {
        await addDoc(collection(db, 'appointments'), {
            studentName: studentName,
            teacherName: teacherName,
            appointmentDate: appointmentDate,
            appointmentTime: appointmentTime,
            status: 'Pending',
            createdAt: serverTimestamp()
        });
        formEl.reset();
        alert('Appointment booked successfully!');
    } catch (error) {
        console.error('Error booking appointment:', error);
        alert(`Error booking appointment: ${error.message}`);
    }
});



// No separate click handler needed; submission above handles booking

function sendEmail() {
    const userEmail = document.getElementById('emailInput').value;
    
    // Send userEmail to backend for processing (using fetch or AJAX)
    fetch('/send-email', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: userEmail }),
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message); // Display success/failure message
    })
    .catch(error => {
        console.error('Error:', error);
    });
}