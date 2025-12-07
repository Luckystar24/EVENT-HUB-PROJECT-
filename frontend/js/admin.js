





/*
// Tabs
const tabLinks = document.querySelectorAll('.tab-link');
const tabContents = document.querySelectorAll('.tab-content');

tabLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const tab = link.dataset.tab;
    tabContents.forEach(tc => tc.classList.add('d-none'));
    document.getElementById(tab).classList.remove('d-none');
    tabLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', ()=> {
  document.body.classList.toggle('dark-mode');
});

// Sample Data Arrays
let events = [
  {eventId:'101', title:'Music Fest', description:'Annual Music Festival', location:'Auditorium', eventDate:'2025-12-15', regStartDate:'2025-12-01', regEndDate:'2025-12-10', organizer:'User1', status:'active', organizerType:'user'},
  {eventId:'102', title:'Coding Hackathon', description:'24h coding event', location:'Lab 3', eventDate:'2025-11-20', regStartDate:'2025-11-10', regEndDate:'2025-11-18', organizer:'User2', status:'active', organizerType:'user'}
];

let registrations = [
  {eventId:'101', eventTitle:'Music Fest', user:'Alice', email:'alice@example.com', registeredOn:'2025-10-22'},
  {eventId:'101', eventTitle:'Music Fest', user:'Bob', email:'bob@example.com', registeredOn:'2025-10-22'},
  {eventId:'102', eventTitle:'Coding Hackathon', user:'Charlie', email:'charlie@example.com', registeredOn:'2025-10-22'}
];

let feedbacks = [
  {id:1, user:'Alice', event:'Music Fest', comment:'Great Event!', rating:5},
  {id:2, user:'Bob', event:'Coding Hackathon', comment:'Loved it!', rating:4},
  {id:3, user:'Charlie', event:'Music Fest', comment:'Amazing!', rating:5}
];

let participants = [
  {event:'Music Fest', user:'Alice', email:'alice@example.com', status:'Attended'},
  {event:'Music Fest', user:'Bob', email:'bob@example.com', status:'Attended'},
  {event:'Coding Hackathon', user:'Charlie', email:'charlie@example.com', status:'Attended'}
];

// Create Event
const createEventForm = document.getElementById('createEventForm');
createEventForm.addEventListener('submit', e=>{
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(createEventForm).entries());
  formData.organizerType = 'admin'; // Mark admin-created
  events.push(formData);
  alert('Event Created Successfully!');
  createEventForm.reset();

  // Switch to View Events tab
  document.querySelector('.tab-link[data-tab="viewEvents"]').click();

  loadEvents();
  loadRegistrations();
  loadFeedback();
  loadParticipants();
});
function loadEvents(){
  const tbody = document.getElementById('eventTableBody');
  tbody.innerHTML='';
  events.forEach((ev, idx)=>{
    const tr = document.createElement('tr');
    tr.classList.toggle('cancelled-event', ev.status==='cancelled');
    tr.innerHTML=`
      <td>${ev.eventId || idx+1}</td>
      <td contenteditable>${ev.title}</td>
      <td contenteditable>${ev.description}</td>
      <td contenteditable>${ev.location}</td>
      <td contenteditable>${ev.eventDate}</td>
      <td contenteditable>${ev.regStartDate}</td>
      <td contenteditable>${ev.regEndDate}</td>
      <td>${ev.organizer} (${ev.organizerType})</td>
      <td>${ev.status}</td>
      <td>
        <button class="btn btn-sm btn-primary updateBtn">Update</button>
        <button class="btn btn-sm btn-danger deleteBtn">Delete</button>
        <button class="btn btn-sm btn-secondary cancelBtn">Cancel</button>
      </td>
    `;
    tbody.appendChild(tr);

    // Update button
    tr.querySelector('.updateBtn').addEventListener('click', ()=>{
      alert('Updated Successfully!');
    });

    // Delete button
    tr.querySelector('.deleteBtn').addEventListener('click', ()=>{
      events.splice(idx,1);
      loadEvents();
      alert('Deleted Successfully!');
    });

    // Cancel button
    tr.querySelector('.cancelBtn').addEventListener('click', ()=>{
      ev.status='cancelled';
      loadEvents();
      loadRegistrations();
      alert('Event Cancelled Successfully!');
    });
  });
}

/*
// Load Events Table
function loadEvents(){
  const tbody = document.getElementById('eventTableBody');
  tbody.innerHTML='';
  events.forEach((ev, idx)=>{
    const tr = document.createElement('tr');
    tr.classList.toggle('cancelled-event', ev.status==='cancelled');
    tr.innerHTML=`
      <td>${ev.eventId || idx+1}</td>
      <td contenteditable>${ev.title}</td>
      <td contenteditable>${ev.description}</td>
      <td contenteditable>${ev.location}</td>
      <td contenteditable>${ev.eventDate}</td>
      <td contenteditable>${ev.regStartDate}</td>
      <td contenteditable>${ev.regEndDate}</td>
      <td>${ev.organizer} (${ev.organizerType})</td>
      <td>${ev.status}</td>
      <td>
        <button class="btn btn-sm btn-primary updateBtn">Update</button>
        <button class="btn btn-sm btn-danger deleteBtn">Delete</button>
        <button class="btn btn-sm btn-secondary cancelBtn">Cancel</button>
      </td>
    `;
    tbody.appendChild(tr);

    tr.querySelector('.updateBtn').addEventListener('click', ()=>{
      alert('Updated Successfully!');
    });
    tr.querySelector('.deleteBtn').addEventListener('click', ()=>{
      events.splice(idx,1);
      loadEvents();
      alert('Deleted Successfully!');
    });
    tr.querySelector('.cancelBtn').addEventListener('click', ()=>{
      ev.status='cancelled';
      loadEvents();
      loadRegistrations();
      alert('Event Cancelled Successfully!');
    });
  });
}*/
/*
// Load Registrations
function loadRegistrations(){
  const tbody = document.getElementById('registrationTableBody');
  tbody.innerHTML='';
  events.forEach(ev=>{
    const regs = registrations.filter(r=>r.eventTitle===ev.title);
    regs.forEach(r=>{
      const tr=document.createElement('tr');
      tr.classList.toggle('cancelled-event', ev.status==='cancelled');
      tr.innerHTML=`
        <td>${ev.title} ${ev.status==='cancelled'?'(Cancelled)':''}</td>
        <td>${r.user}</td>
        <td>${r.email}</td>
        <td>${r.registeredOn}</td>
        <td>${regs.length}</td>
      `;
      tbody.appendChild(tr);
    });
  });
}

// Load Feedback
function loadFeedback(){
  const tbody = document.getElementById('feedbackTableBody');
  tbody.innerHTML='';
  feedbacks.forEach(f=>{
    const tr=document.createElement('tr');
    const stars='★'.repeat(f.rating)+'☆'.repeat(5-f.rating);
    tr.innerHTML=`
      <td>${f.id}</td>
      <td>${f.user}</td>
      <td>${f.event}</td>
      <td>${f.comment}</td>
      <td>${stars}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Load Participants
function loadParticipants(){
  const tbody=document.getElementById('participantsTableBody');
  tbody.innerHTML='';
  events.forEach(ev=>{
    const parts = participants.filter(p=>p.event===ev.title);
    parts.forEach(p=>{
      const tr=document.createElement('tr');
      tr.innerHTML=`
        <td>${ev.title}</td>
        <td>${p.user}</td>
        <td>${p.email}</td>
        <td>${p.status}</td>
        <td>${parts.length}</td>
      `;
      tbody.appendChild(tr);
    });
  });
}

// Initial Load
loadEvents();
loadRegistrations();
loadFeedback();
loadParticipants();
*/
/*


const API_URL = 'http://localhost:5000/api';
const currentUser = JSON.parse(localStorage.getItem('loggedInUser')) || { id: 1, role: 'Admin', name:'Admin' };

// Tabs & Theme
document.querySelectorAll('.tab-link').forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    const tab = link.dataset.tab;
    document.querySelectorAll('.tab-content').forEach(tc=>tc.classList.add('d-none'));
    document.getElementById(tab).classList.remove('d-none');
    document.querySelectorAll('.tab-link').forEach(l=>l.classList.remove('active'));
    link.classList.add('active');
  });
});
document.getElementById('themeToggle')?.addEventListener('click', ()=> document.body.classList.toggle('dark-mode'));

// Load Events
async function loadEvents(){
  const tbody = document.getElementById('eventTableBody');
  if(!tbody) return;
  tbody.innerHTML = '';

  try {
    const res = await fetch(`${API_URL}/events`);
    const events = await res.json();

    events.forEach(ev=>{
      const tr = document.createElement('tr');
      const canEdit = true; // Admin can edit all
      tr.classList.toggle('cancelled-event', ev.status==='cancelled');

      tr.innerHTML = `
        <td>${ev.event_id}</td>
        <td contenteditable="${canEdit}">${ev.title}</td>
        <td contenteditable="${canEdit}">${ev.description}</td>
        <td contenteditable="${canEdit}">${ev.location}</td>
        <td contenteditable="${canEdit}">${ev.event_date}</td>
        <td contenteditable="${canEdit}">${ev.reg_start_date}</td>
        <td contenteditable="${canEdit}">${ev.reg_end_date}</td>
        <td>${ev.status}</td>
        <td>
          <button class="btn btn-sm btn-primary updateBtn">Update</button>
          <button class="btn btn-sm btn-danger deleteBtn">Delete</button>
          ${ev.status==='active'?'<button class="btn btn-sm btn-warning cancelBtn">Cancel</button>':''}
        </td>
      `;
      tbody.appendChild(tr);

      // Update
      tr.querySelector('.updateBtn')?.addEventListener('click', async ()=>{
        const updatedData = {
          title: tr.children[1].innerText,
          description: tr.children[2].innerText,
          location: tr.children[3].innerText,
          event_date: tr.children[4].innerText,
          reg_start_date: tr.children[5].innerText,
          reg_end_date: tr.children[6].innerText,
          status: ev.status
        };
        try {
          const res = await fetch(`${API_URL}/events/${ev.event_id}`, {
            method:'PUT',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify(updatedData)
          });
          if(res.ok) alert('Event Updated!');
        } catch(err){ console.error(err); }
      });

      // Delete
      tr.querySelector('.deleteBtn')?.addEventListener('click', async ()=>{
        if(!confirm('Delete this event?')) return;
        try {
          const res = await fetch(`${API_URL}/events/${ev.event_id}`, { method:'DELETE' });
          if(res.ok){ alert('Deleted!'); loadEvents(); }
        } catch(err){ console.error(err); }
      });

      // Cancel
      tr.querySelector('.cancelBtn')?.addEventListener('click', async ()=>{
        try {
          const res = await fetch(`${API_URL}/events/${ev.event_id}`, {
            method:'PUT',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({...ev, status:'cancelled'})
          });
          if(res.ok){ alert('Event Cancelled!'); loadEvents(); }
        } catch(err){ console.error(err); }
      });
    });
  } catch(err){ console.error(err); }
}

// Create Event
document.getElementById('createEventForm')?.addEventListener('submit', async e=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  data.created_by = currentUser.id;
  data.status = 'active';

  try {
    const res = await fetch(`${API_URL}/events`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(data)
    });
    if(res.ok){ alert('Event Created!'); e.target.reset(); loadEvents(); }
  } catch(err){ console.error(err); }
});

// Initial Load
loadEvents();


*/


/*
const token = localStorage.getItem('jwtToken');

// Fetch Events
const fetchEvents = async () => {
    const res = await fetch('http://localhost:5000/api/events', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const events = await res.json();
    renderEvents(events);
};

// Render Events Table
const renderEvents = (events) => {
    const table = document.getElementById('eventsTable');
    table.innerHTML = '';
    events.forEach(e => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${e.event_id}</td>
            <td contenteditable>${e.title}</td>
            <td contenteditable>${e.description}</td>
            <td contenteditable>${e.location || ''}</td>
            <td contenteditable>${e.event_date}</td>
            <td contenteditable>${e.reg_start_date}</td>
            <td contenteditable>${e.reg_end_date}</td>
            <td>${e.organizer_name}</td>
            <td>${e.status}</td>
            <td>
                <button onclick="updateEvent(${e.event_id}, this)">Update</button>
                <button onclick="deleteEvent(${e.event_id})">Delete</button>
                <button onclick="cancelEvent(${e.event_id})">Cancel</button>
            </td>
        `;
        table.appendChild(tr);
    });
};

// Update Event
const updateEvent = async (id, btn) => {
    const tr = btn.closest('tr');
    const updatedEvent = {
        event_id: id,
        title: tr.cells[1].innerText,
        description: tr.cells[2].innerText,
        location: tr.cells[3].innerText,
        event_date: tr.cells[4].innerText,
        reg_start_date: tr.cells[5].innerText,
        reg_end_date: tr.cells[6].innerText,
        status: tr.cells[8].innerText
    };
    const res = await fetch('http://localhost:5000/api/events', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(updatedEvent)
    });
    const data = await res.json();
    alert(data.message);
    fetchEvents();
};

// Delete Event
const deleteEvent = async (id) => {
    if(!confirm('Are you sure?')) return;
    const res = await fetch(`http://localhost:5000/api/events/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    alert(data.message);
    fetchEvents();
};

// Cancel Event
const cancelEvent = async (id) => {
    const res = await fetch(`http://localhost:5000/api/events/cancel/${id}`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    alert(data.message);
    fetchEvents();
};

// Create Event Form
const createEventForm = document.getElementById('createEventForm');
createEventForm?.addEventListener('submit', async e => {
    e.preventDefault();
    const formData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        location: document.getElementById('location').value,
        event_date: document.getElementById('event_date').value,
        reg_start_date: document.getElementById('reg_start_date').value,
        reg_end_date: document.getElementById('reg_end_date').value,
        status: document.getElementById('status').value
    };
    const res = await fetch('http://localhost:5000/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(formData)
    });
    const data = await res.json();
    alert(data.message);
    createEventForm.reset();
    fetchEvents();
});

// Load events initially
fetchEvents();


*/

/*
// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// ==================== TAB SWITCHING ====================
const tabLinks = document.querySelectorAll(".tab-link");
const tabContents = document.querySelectorAll(".tab-content");

tabLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    tabLinks.forEach((l) => l.classList.remove("active"));
    tabContents.forEach((c) => c.classList.add("d-none"));

    const tabId = link.getAttribute("data-tab");
    document.getElementById(tabId).classList.remove("d-none");
    link.classList.add("active");

    if (tabId === "viewEvents") loadEvents();
    if (tabId === "registrations") loadRegistrations();
    if (tabId === "feedback") loadFeedback();
    if (tabId === "participants") loadParticipants();
  });
});

// ==================== BACKEND API URL ====================
const API_BASE = "http://localhost:5000/api";
const token = localStorage.getItem("jwtToken"); // stored from login page

// ==================== CREATE EVENT ====================
document
  .getElementById("createEventForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const eventData = {
      title: formData.get("title"),
      description: formData.get("description"),
      location: formData.get("location"),
      event_date: formData.get("eventDate"),
      reg_start_date: formData.get("regStartDate"),
      reg_end_date: formData.get("regEndDate"),
      organizer_id: 1, // static for now
      status: formData.get("status").charAt(0).toUpperCase() + formData.get("status").slice(1)
    };

    try {
      const res = await fetch(`${API_BASE}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(eventData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Event Created Successfully!");
        e.target.reset();
        loadEvents();
      } else {
        alert(`❌ ${data.message || "Error creating event"}`);
      }
    } catch (err) {
      alert("⚠️ Backend not reachable!");
      console.error(err);
    }
  });

// ==================== LOAD EVENTS ====================
async function loadEvents() {
  const tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = `<tr><td colspan="10">Loading...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/events`);
    const events = await res.json();

    tbody.innerHTML = "";
    events.forEach((ev) => {
      const row = document.createElement("tr");
      row.className = ev.status === "Cancelled" ? "cancelled-event" : "";
      row.innerHTML = `
        <td>${ev.event_id}</td>
        <td>${ev.title}</td>
        <td>${ev.description}</td>
        <td>${ev.location}</td>
        <td>${ev.event_date}</td>
        <td>${ev.reg_start_date}</td>
        <td>${ev.reg_end_date}</td>
        <td>${ev.organizer_id}</td>
        <td>${ev.status}</td>
        <td>
          <button class="btn btn-sm btn-warning me-1" onclick="editEvent(${ev.event_id})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteEvent(${ev.event_id})">Delete</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error(err);
    tbody.innerHTML = `<tr><td colspan="10">Error loading events</td></tr>`;
  }
}

// ==================== DELETE EVENT ====================
async function deleteEvent(id) {
  if (!confirm("Are you sure you want to delete this event?")) return;

  try {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) {
      alert("✅ Event deleted!");
      loadEvents();
    } else {
      alert(`❌ ${data.message}`);
    }
  } catch (err) {
    alert("⚠️ Error deleting event");
  }
}

// ==================== EDIT EVENT ====================
async function editEvent(id) {
  const newTitle = prompt("Enter new title:");
  if (!newTitle) return;

  try {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title: newTitle }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("✅ Event updated!");
      loadEvents();
    } else {
      alert(`❌ ${data.message}`);
    }
  } catch (err) {
    alert("⚠️ Error updating event");
  }
}

// ==================== LOAD REGISTRATIONS ====================
async function loadRegistrations() {
  const tbody = document.getElementById("registrationTableBody");
  tbody.innerHTML = `<tr><td colspan="5">Loading...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/registrations`);
    const regs = await res.json();

    tbody.innerHTML = "";
    regs.forEach((r) => {
      tbody.innerHTML += `
        <tr>
          <td>${r.event_title || "N/A"}</td>
          <td>${r.user_name || "N/A"}</td>
          <td>${r.email || "N/A"}</td>
          <td>${r.timestamp || "N/A"}</td>
          <td>${r.total || 1}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Error loading registrations", err);
  }
}

// ==================== LOAD FEEDBACK ====================
async function loadFeedback() {
  const tbody = document.getElementById("feedbackTableBody");
  tbody.innerHTML = `<tr><td colspan="5">Loading...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/feedback`);
    const feedback = await res.json();

    tbody.innerHTML = "";
    feedback.forEach((f) => {
      tbody.innerHTML += `
        <tr>
          <td>${f.feedback_id}</td>
          <td>${f.user_name || "N/A"}</td>
          <td>${f.event_title || "N/A"}</td>
          <td>${f.comment}</td>
          <td>${f.rating}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Error loading feedback", err);
  }
}

// ==================== LOAD PARTICIPANTS ====================
async function loadParticipants() {
  const tbody = document.getElementById("participantsTableBody");
  tbody.innerHTML = `<tr><td colspan="5">Loading...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/registrations`);
    const participants = await res.json();

    tbody.innerHTML = "";
    participants.forEach((p) => {
      tbody.innerHTML += `
        <tr>
          <td>${p.event_title || "N/A"}</td>
          <td>${p.user_name || "N/A"}</td>
          <td>${p.email || "N/A"}</td>
          <td>Registered</td>
          <td>${p.total || 1}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Error loading participants", err);
  }
}

// ==================== INITIAL LOAD ====================
window.addEventListener("DOMContentLoaded", () => {
  loadEvents();
});





*/
/*
// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// ==================== TAB SWITCHING ====================
const tabLinks = document.querySelectorAll(".tab-link");
const tabContents = document.querySelectorAll(".tab-content");

tabLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    tabLinks.forEach((l) => l.classList.remove("active"));
    tabContents.forEach((c) => c.classList.add("d-none"));

    const tabId = link.getAttribute("data-tab");
    document.getElementById(tabId).classList.remove("d-none");
    link.classList.add("active");

    if (tabId === "viewEvents") loadEvents();
    if (tabId === "registrations") loadRegistrations();
    if (tabId === "feedback") loadFeedback();
    if (tabId === "participants") loadParticipants();
  });
});

// ==================== BACKEND API ====================
const API_BASE = "http://localhost:5000/api";
const token = localStorage.getItem("jwtToken"); // stored after login

// ==================== CREATE EVENT ====================
document.getElementById("createEventForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const eventData = {
    title: formData.get("title"),
    description: formData.get("description"),
    location: formData.get("location"),
    event_date: formData.get("eventDate"),
    reg_start_date: formData.get("regStartDate"),
    reg_end_date: formData.get("regEndDate"),
    organizer_id: 1, // static for now
    status: formData.get("status").charAt(0).toUpperCase() + formData.get("status").slice(1)
  };

  try {
    const res = await fetch(`${API_BASE}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(eventData),
    });

    const data = await res.json();
    if (res.ok) {
      alert("✅ Event Created Successfully!");
      e.target.reset();
      loadEvents(); // refresh view events immediately
      document.querySelector('[data-tab="viewEvents"]').click(); // switch tab
    } else {
      alert(`❌ ${data.message || "Error creating event"}`);
    }
  } catch (err) {
    alert("⚠️ Backend not reachable!");
    console.error(err);
  }
});

// ==================== LOAD EVENTS ====================
async function loadEvents() {
  const tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = `<tr><td colspan="10">Loading...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/events`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const events = await res.json();

    tbody.innerHTML = "";
    events.forEach((ev) => {
      const row = document.createElement("tr");
      row.className = ev.status.toLowerCase() === "cancelled" ? "cancelled-event" : "";
      row.innerHTML = `
        <td>${ev.event_id}</td>
        <td>${ev.title}</td>
        <td>${ev.description}</td>
        <td>${ev.location}</td>
        <td>${ev.event_date}</td>
        <td>${ev.reg_start_date}</td>
        <td>${ev.reg_end_date}</td>
        <td>${ev.organizer_id}</td>
        <td>${ev.status}</td>
        <td>
          <button class="btn btn-sm btn-warning me-1" onclick="openEditModal(${ev.event_id})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteEvent(${ev.event_id})">Delete</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error(err);
    tbody.innerHTML = `<tr><td colspan="10">Error loading events</td></tr>`;
  }
}

// ==================== DELETE EVENT ====================
async function deleteEvent(id) {
  if (!confirm("Are you sure you want to delete this event?")) return;

  try {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) {
      alert("✅ Event deleted!");
      loadEvents();
    } else {
      alert(`❌ ${data.message}`);
    }
  } catch (err) {
    alert("⚠️ Error deleting event");
  }
}

// ==================== EDIT EVENT MODAL ====================
const editModal = document.getElementById("editModal");
const closeEditModal = document.getElementById("closeEditModal");
let editingEventId = null;

function openEditModal(id) {
  editingEventId = id;

  // fetch event details
  fetch(`${API_BASE}/events/${id}`, { headers: { Authorization: `Bearer ${token}` } })
    .then((res) => res.json())
    .then((ev) => {
      document.getElementById("editTitle").value = ev.title;
      document.getElementById("editDescription").value = ev.description;
      document.getElementById("editLocation").value = ev.location;
      document.getElementById("editDate").value = ev.event_date;
      document.getElementById("editStatus").value = ev.status.toLowerCase();
      editModal.style.display = "block";
    })
    .catch((err) => console.error(err));
}

closeEditModal.onclick = () => {
  editModal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target == editModal) editModal.style.display = "none";
};

document.getElementById("saveEditBtn").addEventListener("click", async () => {
  const updatedData = {
    title: document.getElementById("editTitle").value,
    description: document.getElementById("editDescription").value,
    location: document.getElementById("editLocation").value,
    event_date: document.getElementById("editDate").value,
    status: document.getElementById("editStatus").value.charAt(0).toUpperCase() + document.getElementById("editStatus").value.slice(1)
  };

  try {
    const res = await fetch(`${API_BASE}/events/${editingEventId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedData),
    });
    const data = await res.json();
    if (res.ok) {
      alert("✅ Event updated!");
      editModal.style.display = "none";
      loadEvents();
    } else {
      alert(`❌ ${data.message}`);
    }
  } catch (err) {
    alert("⚠️ Error updating event");
  }
});

// ==================== PLACEHOLDERS FOR OTHER TABS ====================
async function loadRegistrations() { /* Implement later */ 
/*}
async function loadFeedback() { /* Implement later *//* }
async function loadParticipants() { /* Implement later */ /*}

// ==================== INITIAL LOAD ====================
window.addEventListener("DOMContentLoaded", () => {
  loadEvents();
});
*/
// ==================== THEME TOGGLE ====================

// ==================== CONFIG ====================
/*
const API_BASE = "http://localhost:5000/api";
const token = localStorage.getItem("jwtToken");
let allEvents = [];

// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// ==================== TAB SWITCHING ====================
const tabLinks = document.querySelectorAll(".tab-link");
const tabContents = document.querySelectorAll(".tab-content");

tabLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    tabLinks.forEach((l) => l.classList.remove("active"));
    tabContents.forEach((c) => c.classList.add("d-none"));

    const tabId = link.getAttribute("data-tab");
    document.getElementById(tabId).classList.remove("d-none");
    link.classList.add("active");

    if (tabId === "viewEvents") loadEvents();
    if (tabId === "registrations") loadRegistrations();
    if (tabId === "feedback") loadFeedback();
  });
});

// ==================== CREATE EVENT ====================
document.getElementById("createEventForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const eventData = {
    title: f.get("title"),
    description: f.get("description"),
    location: f.get("location"),
    event_date: f.get("eventDate"),
    reg_start_date: f.get("regStartDate"),
    reg_end_date: f.get("regEndDate"),
    status: f.get("status"),
  };

  try {
    const res = await fetch(`${API_BASE}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(eventData),
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Event Created Successfully!");
      e.target.reset();
      document.querySelector('[data-tab="viewEvents"]').click();
    } else {
      alert(`❌ ${data.message || "Failed to create event!"}`);
    }
  } catch (err) {
    console.error("Error creating event:", err);
    alert("⚠️ Server Error. Please try again.");
  }
});

// ==================== LOAD EVENTS ====================
async function loadEvents() {
  const tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = `<tr><td colspan="10">Loading...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/events`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    allEvents = await res.json();
    renderEvents(allEvents);
  } catch (err) {
    console.error("Error loading events:", err);
    tbody.innerHTML = `<tr><td colspan="10">⚠️ Error loading events</td></tr>`;
  }
}

// ==================== RENDER EVENTS ====================
function renderEvents(events) {
  const tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = "";

  if (!Array.isArray(events) || events.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" class="text-center text-muted">No events found</td></tr>`;
    return;
  }

  const formatDate = (d) => (d ? new Date(d).toISOString().split("T")[0] : "-");

  events.forEach((ev) => {
    const eventId = ev.event_id;
    const organizer = ev.organizer_name || "Admin";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${eventId}</td>
      <td>${ev.title}</td>
      <td>${ev.description}</td>
      <td>${ev.location}</td>
      <td>${formatDate(ev.event_date)}</td>
      <td>${formatDate(ev.reg_start_date)}</td>
      <td>${formatDate(ev.reg_end_date)}</td>
      <td>${organizer}</td>
      <td>${ev.status}</td>
      <td class="text-center">
        <button class="btn btn-sm btn-primary me-1" onclick="openEditModal(${eventId})">Edit</button>
        <button class="btn btn-sm btn-warning me-1" onclick="cancelEvent(${eventId})">Cancel</button>
        <button class="btn btn-sm btn-danger" onclick="deleteEvent(${eventId})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// ==================== FORMAT DATE ====================
function formatDate(d) {
  return d ? new Date(d).toISOString().split("T")[0] : "";
}

// ==================== CANCEL EVENT ====================
async function cancelEvent(eventId) {
  if (!confirm("Are you sure you want to cancel this event?")) return;

  try {
    const res = await fetch(`${API_BASE}/events/${eventId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: "Cancelled" }),
    });

    if (res.ok) {
      alert("⚠️ Event cancelled!");
      loadEvents();
    } else {
      alert("❌ Failed to cancel event");
    }
  } catch (err) {
    console.error("Error cancelling event:", err);
  }
}

// ==================== DELETE EVENT ====================
async function deleteEvent(eventId) {
  if (!confirm("Do you really want to delete this event?")) return;

  try {
    const res = await fetch(`${API_BASE}/events/${eventId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      alert("🗑️ Event deleted successfully!");
      loadEvents();
    } else {
      const data = await res.json();
      alert(`❌ ${data.message || "Failed to delete event"}`);
    }
  } catch (err) {
    console.error("Error deleting event:", err);
  }
}

// ==================== LOAD REGISTRATIONS ====================
async function loadRegistrations() {
  const tbody = document.getElementById("registrationTableBody");
  tbody.innerHTML = `<tr><td colspan="5">Loading...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/registrations/all`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    tbody.innerHTML = "";

    if (!Array.isArray(data) || data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No registrations found</td></tr>`;
      return;
    }

    data.forEach((r) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${r.reg_id}</td>
        <td>${r.event_title || "N/A"}</td>
        <td>${r.username || "N/A"}</td>
        <td>${r.email || "N/A"}</td>
        <td>${r.timestamp ? new Date(r.timestamp).toLocaleString() : "-"}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error("Error loading registrations:", err);
    tbody.innerHTML = `<tr><td colspan="5">⚠️ Error loading registrations</td></tr>`;
  }
}

// ==================== LOAD FEEDBACK ====================
async function loadFeedback() {
  const tbody = document.getElementById("feedbackTableBody");
  tbody.innerHTML = `<tr><td colspan="5">Loading feedback...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/feedback`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    tbody.innerHTML = "";

    if (!Array.isArray(data) || data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No feedback available</td></tr>`;
      return;
    }

    data.forEach((f) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${f.feedback_id}</td>
        <td>${f.username || "Anonymous"}</td>
        <td>${f.event_title || "N/A"}</td>
        <td>${f.comment || ""}</td>
        <td>${f.rating ? `${f.rating} ⭐` : "-"}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error("Error loading feedback:", err);
    tbody.innerHTML = `<tr><td colspan="5" class="text-danger">Error loading feedback</td></tr>`;
  }
}

// ==================== INITIAL LOAD ====================
window.addEventListener("DOMContentLoaded", loadEvents);

*/


// ==================== CONFIG ====================
const API_BASE = "http://localhost:5000/api";
const token = localStorage.getItem("jwtToken");
let allEvents = []; // store events globally

// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
// ==================== LOGOUT FUNCTION ====================
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
  const confirmLogout = confirm("Are you sure you want to logout?");
  if (confirmLogout) {
    // Clear all saved login info (token, user data)
    localStorage.clear();

    // Redirect to login page
    window.location.href = "login.html";
  }
});


// ==================== TAB SWITCHING ====================
const tabLinks = document.querySelectorAll(".tab-link");
const tabContents = document.querySelectorAll(".tab-content");

tabLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    tabLinks.forEach((l) => l.classList.remove("active"));
    tabContents.forEach((c) => c.classList.add("d-none"));

    const tabId = link.getAttribute("data-tab");
    document.getElementById(tabId).classList.remove("d-none");
    link.classList.add("active");

    if (tabId === "viewEvents") loadEvents();
    if (tabId === "registrations") loadRegistrations();
    if (tabId === "feedback") loadFeedback();
  });
});

// ==================== CREATE EVENT ====================
document.getElementById("createEventForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const eventData = {
    title: f.get("title"),
    description: f.get("description"),
    location: f.get("location"),
    event_date: f.get("eventDate"),
    reg_start_date: f.get("regStartDate"),
    reg_end_date: f.get("regEndDate"),
    status: f.get("status"),
  };

  try {
    const res = await fetch(`${API_BASE}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(eventData),
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Event Created Successfully!");
      e.target.reset();
      document.querySelector('[data-tab="viewEvents"]').click();
    } else {
      alert(`❌ ${data.message || "Failed to create event!"}`);
    }
  } catch (err) {
    console.error("Error creating event:", err);
    alert("⚠️ Server Error. Please try again.");
  }
});

// ==================== LOAD EVENTS ====================
async function loadEvents() {
  const tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = `<tr><td colspan="10">Loading...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/events`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    allEvents = await res.json();
    renderEvents(allEvents);
  } catch (err) {
    console.error("Error loading events:", err);
    tbody.innerHTML = `<tr><td colspan="10">⚠️ Error loading events</td></tr>`;
  }
}

// ==================== RENDER EVENTS ====================
function renderEvents(events) {
  const tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = "";

  if (!Array.isArray(events) || events.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" class="text-center text-muted">No events found</td></tr>`;
    return;
  }

  const formatDate = (d) => (d ? new Date(d).toISOString().split("T")[0] : "-");

  events.forEach((ev) => {
    const eventId = ev.event_id;
    const organizer = ev.organizer_name || "Admin";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${eventId}</td>
      <td>${ev.title}</td>
      <td>${ev.description}</td>
      <td>${ev.location}</td>
      <td>${formatDate(ev.event_date)}</td>
      <td>${formatDate(ev.reg_start_date)}</td>
      <td>${formatDate(ev.reg_end_date)}</td>
      <td>${organizer}</td>
      <td>${ev.status}</td>
      <td class="text-center">
        <button class="btn btn-sm btn-primary me-1" onclick="openEditModal(${eventId})">Edit</button>
        <button class="btn btn-sm btn-warning me-1" onclick="cancelEvent(${eventId})">Cancel</button>
        <button class="btn btn-sm btn-danger" onclick="deleteEvent(${eventId})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// ==================== FILTER & SEARCH ====================
document.getElementById("eventSearch").addEventListener("input", filterEvents);
document.getElementById("statusFilter").addEventListener("change", filterEvents);

function filterEvents() {
  const searchText = document.getElementById("eventSearch").value.toLowerCase();
  const selectedStatus = document.getElementById("statusFilter").value;

  const filtered = allEvents.filter((ev) => {
    const matchesSearch =
      ev.title.toLowerCase().includes(searchText) ||
      ev.location.toLowerCase().includes(searchText) ||
      ev.status.toLowerCase().includes(searchText);
    const matchesStatus = !selectedStatus || ev.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  renderEvents(filtered);
}

// ==================== EDIT EVENT (MODAL) ====================
let currentEditId = null;

async function openEditModal(eventId) {
  currentEditId = eventId;

  const ev = allEvents.find((e) => e.event_id === eventId);
  if (!ev) return alert("⚠️ Event not found!");

  document.getElementById("editEventId").value = ev.event_id;
  document.getElementById("editTitle").value = ev.title;
  document.getElementById("editDescription").value = ev.description;
  document.getElementById("editLocation").value = ev.location;
  document.getElementById("editEventDate").value = formatDate(ev.event_date);
  document.getElementById("editRegStartDate").value = formatDate(ev.reg_start_date);
  document.getElementById("editRegEndDate").value = formatDate(ev.reg_end_date);
  document.getElementById("editStatus").value = ev.status;

  const modal = new bootstrap.Modal(document.getElementById("editModal"));
  modal.show();
}

document.getElementById("saveEditBtn").addEventListener("click", async () => {
  const id = document.getElementById("editEventId").value;
  const updatedData = {
    title: document.getElementById("editTitle").value,
    description: document.getElementById("editDescription").value,
    location: document.getElementById("editLocation").value,
    event_date: document.getElementById("editEventDate").value,
    reg_start_date: document.getElementById("editRegStartDate").value,
    reg_end_date: document.getElementById("editRegEndDate").value,
    status: document.getElementById("editStatus").value,
  };

  try {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedData),
    });

    const data = await res.json();
    if (res.ok) {
      alert("✅ Event updated successfully!");
      const modal = bootstrap.Modal.getInstance(document.getElementById("editModal"));
      modal.hide();
      loadEvents();
    } else {
      alert(`❌ ${data.message || "Failed to update event"}`);
    }
  } catch (err) {
    console.error("Error updating event:", err);
    alert("⚠️ Server Error while updating.");
  }
});

function formatDate(d) {
  return d ? new Date(d).toISOString().split("T")[0] : "";
}

// ==================== CANCEL EVENT ====================
async function cancelEvent(eventId) {
  if (!confirm("Are you sure you want to cancel this event?")) return;

  try {
    const res = await fetch(`${API_BASE}/events/${eventId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: "Cancelled" }),
    });

    if (res.ok) {
      alert("⚠️ Event cancelled!");
      loadEvents();
    } else {
      alert("❌ Failed to cancel event");
    }
  } catch (err) {
    console.error("Error cancelling event:", err);
  }
}

// ==================== DELETE EVENT ====================
async function deleteEvent(eventId) {
  if (!confirm("Do you really want to delete this event?")) return;

  try {
    const res = await fetch(`${API_BASE}/events/${eventId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      alert("🗑️ Event deleted successfully!");
      loadEvents();
    } else {
      const data = await res.json();
      alert(`❌ ${data.message || "Failed to delete event"}`);
    }
  } catch (err) {
    console.error("Error deleting event:", err);
  }
}
// ==================== LOAD REGISTRATIONS ====================
async function loadRegistrations() {
  const tbody = document.getElementById("registrationTableBody");
  tbody.innerHTML = `<tr><td colspan="5">Loading...</td></tr>`;

  try {
    // Updated endpoint to match backend
    const res = await fetch(`${API_BASE}/registrations/all`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const regs = await res.json();
    tbody.innerHTML = "";

    if (!Array.isArray(regs) || regs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No registrations found</td></tr>`;
      return;
    }

    // Correct field mapping to backend schema
    regs.forEach((r) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${r.reg_id}</td>
        <td>${r.event_title || "N/A"}</td>
        <td>${r.username || "N/A"}</td>
        <td>${r.email || "N/A"}</td>
        <td>${r.timestamp ? new Date(r.timestamp).toLocaleString() : "-"}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error("Error loading registrations:", err);
    tbody.innerHTML = `<tr><td colspan="5">⚠️ Error loading registrations</td></tr>`;
  }
}

// ==================== LOAD FEEDBACK ====================
async function loadFeedback() {
  const tbody = document.getElementById("feedbackTableBody");
  tbody.innerHTML = `<tr><td colspan="5">Loading feedback...</td></tr>`;

  try {
    const res = await fetch(`${API_BASE}/feedback`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const feedbacks = await res.json();
    tbody.innerHTML = "";

    if (!Array.isArray(feedbacks) || feedbacks.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No feedback available</td></tr>`;
      return;
    }

    // Correct field mapping for feedbacks
    feedbacks.forEach((f) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${f.feedback_id}</td>
        <td>${f.username || "Anonymous"}</td>
        <td>${f.event_title || "N/A"}</td>
        <td>${f.comment || ""}</td>
        <td>${f.rating ? `${f.rating} ⭐` : "-"}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error("Error loading feedback:", err);
    tbody.innerHTML = `<tr><td colspan="5" class="text-danger">Error loading feedback</td></tr>`;
  }
}


