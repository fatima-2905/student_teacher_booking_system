// Firestore-backed view and actions
import { db } from './firebase.js';
import { collection, onSnapshot, doc, updateDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/9.1.3/firebase-firestore.js';

const tableBody = document.getElementById('appointments-list');

function renderRow(id, data) {
	const row = document.createElement('tr');
	row.setAttribute('data-id', id);
	row.innerHTML = `
		<td>${data.studentName || ''}</td>
		<td>${data.teacherName || ''}</td>
		<td>${data.appointmentDate || ''}</td>
		<td>${data.appointmentTime || ''}</td>
		<td>${data.status || ''}</td>
		<td>
			<button data-action="approve">Approve</button>
			<button data-action="delete">Delete</button>
		</td>
	`;
	return row;
}

function attachTableHandlers() {
	tableBody.addEventListener('click', async (e) => {
		const target = e.target;
		if (!(target instanceof Element)) return;
		const action = target.getAttribute('data-action');
		if (!action) return;
		const row = target.closest('tr');
		if (!row) return;
		const id = row.getAttribute('data-id');
		if (!id) return;
		const ref = doc(db, 'appointments', id);
		try {
			if (action === 'approve') {
				await updateDoc(ref, { status: 'Approved' });
			} else if (action === 'delete') {
				await deleteDoc(ref);
			}
		} catch (error) {
			console.error('Action error:', error);
			alert(`Error: ${error.message}`);
		}
	});
}

function subscribeAppointments() {
	const colRef = collection(db, 'appointments');
	return onSnapshot(colRef, (snapshot) => {
		tableBody.innerHTML = '';
		if (snapshot.empty) {
			const row = document.createElement('tr');
			row.innerHTML = `<td colspan="6">No appointments yet.</td>`;
			tableBody.appendChild(row);
			return;
		}
		snapshot.forEach((docSnap) => {
			const row = renderRow(docSnap.id, docSnap.data());
			tableBody.appendChild(row);
		});
	}, (error) => {
		console.error('Realtime subscription error:', error);
		alert(`Error loading appointments: ${error.message}`);
	});
}

attachTableHandlers();
subscribeAppointments();