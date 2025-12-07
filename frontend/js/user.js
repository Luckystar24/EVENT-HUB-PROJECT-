/*// Current User (simulate login)
const currentUser = "User1";

// Tabs
const tabLinks = document.querySelectorAll('.tab-link');
const tabContents = document.querySelectorAll('.tab-content');

tabLinks.forEach(link => {
  link.addEventListener('click', e=>{
    e.preventDefault();
    const tab = link.dataset.tab;
    tabContents.forEach(tc=>tc.classList.add('d-none'));
    document.getElementById(tab).classList.remove('d-none');
    tabLinks.forEach(l=>l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', ()=>{ document.body.classList.toggle('dark-mode'); });

// Sample Data
let events = []; // Will hold all events (admin+user)
let registrations = [];
let feedbacks = [];

// Create Event
document.getElementById('createEventForm').addEventListener('submit', e=>{
  e.preventDefault();
  const ev = Object.fromEntries(new FormData(e.target).entries());
  ev.creator = currentUser;
  events.push(ev);
  alert('Event Created Successfully!');
  e.target.reset();
  document.querySelector('.tab-link[data-tab="viewEvents"]').click();
  loadEvents();
  loadRegistrations();
  loadFeedback();
});

// Load Events Table
function loadEvents(){
  const tbody = document.getElementById('eventTableBody');
  tbody.innerHTML='';
  events.forEach((ev, idx)=>{
    const tr = document.createElement('tr');
    tr.classList.toggle('cancelled-event', ev.status==='cancelled');
    const canEdit = ev.creator===currentUser;
    tr.innerHTML=`
      <td>${ev.eventId||idx+1}</td>
      <td contenteditable="${canEdit}">${ev.title}</td>
      <td contenteditable="${canEdit}">${ev.description}</td>
      <td contenteditable="${canEdit}">${ev.location}</td>
      <td contenteditable="${canEdit}">${ev.eventDate}</td>
      <td contenteditable="${canEdit}">${ev.regStartDate}</td>
      <td contenteditable="${canEdit}">${ev.regEndDate}</td>
      <td>${ev.status}</td>
      <td>
        ${canEdit?'<button class="btn btn-sm btn-primary updateBtn">Update</button>':''}
        ${canEdit?'<button class="btn btn-sm btn-danger deleteBtn">Delete</button>':''}
        <button class="btn btn-sm btn-success registerBtn">Register</button>
        <button class="btn btn-sm btn-warning feedbackBtn">Feedback</button>
      </td>`;
    tbody.appendChild(tr);

    if(canEdit){
      tr.querySelector('.updateBtn').addEventListener('click', ()=>{
        alert('Updated Successfully!');
      });
      tr.querySelector('.deleteBtn').addEventListener('click', ()=>{
        events.splice(idx,1); loadEvents(); alert('Deleted Successfully!');
      });
    }

    tr.querySelector('.registerBtn').addEventListener('click', ()=>{
      registrations.push({eventId:ev.eventId, eventTitle:ev.title, user:currentUser, email:'user@example.com', registeredOn:new Date().toISOString().split('T')[0]});
      document.querySelector('.tab-link[data-tab="registerTab"]').click();
      loadRegistrations();
      alert('Registered Successfully!');
    });

    tr.querySelector('.feedbackBtn').addEventListener('click', ()=>{
      document.querySelector('.tab-link[data-tab="feedback"]').click();
      const feedbackDiv = document.createElement('div');
      feedbackDiv.classList.add('p-3','mb-2','border','rounded');
      feedbackDiv.innerHTML=`
        <strong>Give Feedback for ${ev.title}</strong>
        <div id="starContainer" style="cursor:pointer;">
          <i class="fa-regular fa-star starIcon" data-value="1"></i>
          <i class="fa-regular fa-star starIcon" data-value="2"></i>
          <i class="fa-regular fa-star starIcon" data-value="3"></i>
          <i class="fa-regular fa-star starIcon" data-value="4"></i>
          <i class="fa-regular fa-star starIcon" data-value="5"></i>
        </div>
        <textarea id="feedbackComment" class="form-control mt-2" placeholder="Enter comment"></textarea>
        <button class="btn btn-sm btn-success mt-2" id="submitFeedback">Submit Feedback</button>
      `;
      document.getElementById('feedback').prepend(feedbackDiv);

      let selectedRating=0;
      const stars = feedbackDiv.querySelectorAll('.starIcon');
      stars.forEach(star=>{
        star.addEventListener('mouseenter', ()=>{
          stars.forEach(s=>s.className='fa-regular fa-star starIcon');
          for(let i=0;i<star.dataset.value;i++){ stars[i].className='fa-solid fa-star starIcon'; }
        });
        star.addEventListener('click', ()=>{ selectedRating=parseInt(star.dataset.value); });
      });

      feedbackDiv.querySelector('#submitFeedback').addEventListener('click', ()=>{
        const comment = feedbackDiv.querySelector('#feedbackComment').value;
        if(selectedRating===0){ alert('Select rating'); return; }
        feedbacks.push({event:ev.title,user:currentUser,comment,rating:selectedRating});
        loadFeedback();
        feedbackDiv.remove();
        alert('Feedback submitted!');
      });
    });
  });
}

// Load Registrations
function loadRegistrations(){
  const tbody = document.getElementById('registrationTableBody');
  tbody.innerHTML='';
  events.forEach(ev=>{
    const regs = registrations.filter(r=>r.eventTitle===ev.title);
    regs.forEach(r=>{
      const tr=document.createElement('tr');
      tr.innerHTML=`<td>${ev.title}</td><td>${r.user}</td><td>${r.email}</td><td>${r.registeredOn}</td><td>${regs.length}</td>`;
      tbody.appendChild(tr);
    });
  });
}

// Load Feedback
function loadFeedback(){
  const tbody = document.getElementById('feedbackTableBody');
  tbody.innerHTML='';
  events.forEach(ev=>{
    const fbs = feedbacks.filter(f=>f.event===ev.title);
    fbs.forEach(f=>{
      const tr = document.createElement('tr');
      let starsHTML='';
      for(let i=1;i<=5;i++){
        starsHTML += i<=f.rating?'<i class="fa-solid fa-star starIcon"></i>':'<i class="fa-regular fa-star starIcon"></i>';
      }
      tr.innerHTML=`<td>${ev.title}</td><td>${f.user}</td><td>${f.comment}</td><td>${starsHTML}</td>`;
      tbody.appendChild(tr);
    });
  });
}

// Initial Load
loadEvents();
loadRegistrations();
loadFeedback();

*/
/*
const API_URL = 'http://localhost:5000/api';
const currentUser = JSON.parse(localStorage.getItem('loggedInUser')) || { id: 2, role: 'User', name:'User1' };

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
      const canEdit = ev.created_by === currentUser.id;
      const tr = document.createElement('tr');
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
          ${canEdit ? '<button class="btn btn-sm btn-primary updateBtn">Update</button>' : ''}
          ${canEdit ? '<button class="btn btn-sm btn-danger deleteBtn">Delete</button>' : ''}
          <button class="btn btn-sm btn-success registerBtn">Register</button>
          <button class="btn btn-sm btn-info feedbackBtn">Feedback</button>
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

      // Register
      tr.querySelector('.registerBtn')?.addEventListener('click', async ()=>{
        try {
          const res = await fetch(`${API_URL}/registrations`, {
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({user_id: currentUser.id, event_id: ev.event_id})
          });
          if(res.ok) alert('Registered!');
        } catch(err){ console.error(err); }
      });

      // Feedback
      tr.querySelector('.feedbackBtn')?.addEventListener('click', ()=>{
        const comment = prompt(`Give feedback for ${ev.title}`);
        const rating = prompt('Rating (1-5)');
        if(!comment || !rating) return;
        fetch(`${API_URL}/feedbacks`, {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({user_id: currentUser.id, event_id: ev.event_id, comment, rating})
        }).then(res=>res.ok?alert('Feedback submitted') : alert('Error')).catch(err=>console.error(err));
      });
    });
  } catch(err){ console.error(err); }
}

// Create own event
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

// Initial load
loadEvents();

*/


/*


const API_BASE = "http://localhost:5000/api";
const token = localStorage.getItem("jwtToken");
const userId = localStorage.getItem("userId") || 1;

// 🌙 THEME TOGGLE
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const dark = document.body.classList.contains("dark-mode");
  themeIcon.className = dark ? "fas fa-sun" : "fas fa-moon";
  localStorage.setItem("theme", dark ? "dark" : "light");
});

window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.className = "fas fa-sun";
  }
  loadEvents();
});

// 🧭 TAB SWITCHING
const tabs = document.querySelectorAll(".tab-link");
const contents = document.querySelectorAll(".tab-content");
tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    tabs.forEach((t) => t.classList.remove("active"));
    contents.forEach((c) => c.classList.add("d-none"));
    const id = tab.getAttribute("data-tab");
    document.getElementById(id).classList.remove("d-none");
    tab.classList.add("active");
    if (id === "viewEvents") loadEvents();
    if (id === "feedback") loadFeedback();
  });
});

// 🟦 CREATE EVENT
document.getElementById("createEventForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);

  const eventData = {
    eventId: formData.get("eventId"),
    title: formData.get("title"),
    description: formData.get("description"),
    location: formData.get("location"),
    event_date: formData.get("eventDate"),
    reg_start_date: formData.get("regStartDate"),
    reg_end_date: formData.get("regEndDate"),
    organizer: formData.get("organizer"),
    createdBy: userId,
    status: formData.get("status").charAt(0).toUpperCase() + formData.get("status").slice(1),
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

    if (res.ok) {
      alert("✅ Event Created Successfully!");
      e.target.reset();
      document.querySelector('[data-tab="viewEvents"]').click();
    } else {
      const data = await res.json();
      alert(`❌ ${data.message || "Failed to create event"}`);
    }
  } catch {
    alert("⚠️ Server not reachable!");
  }
});

// 🟩 LOAD EVENTS
async function loadEvents() {
  const tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = "<tr><td colspan='10'>Loading...</td></tr>";

  try {
    const res = await fetch(`${API_BASE}/events/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const { createdEvents, registeredEvents } = await res.json();
    tbody.innerHTML = "";

    // 🟦 User-Created Events
    createdEvents.forEach((ev) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td contenteditable="true" data-field="eventId">${ev.eventId}</td>
        <td contenteditable="true" data-field="title">${ev.title}</td>
        <td contenteditable="true" data-field="description">${ev.description}</td>
        <td contenteditable="true" data-field="location">${ev.location}</td>
        <td contenteditable="true" data-field="event_date">${ev.event_date}</td>
        <td contenteditable="true" data-field="reg_start_date">${ev.reg_start_date}</td>
        <td contenteditable="true" data-field="reg_end_date">${ev.reg_end_date}</td>
        <td contenteditable="true" data-field="organizer">${ev.organizer}</td>
        <td contenteditable="true" data-field="status">${ev.status}</td>
        <td>
          <button class="btn btn-sm btn-success me-1" onclick="saveInlineEdit(${ev.id}, this)">Save</button>
          <button class="btn btn-sm btn-danger me-1" onclick="deleteEvent(${ev.id})">Delete</button>
          <span class="badge bg-secondary">Your Event</span>
        </td>
      `;
      tbody.appendChild(row);
    });

    // 🟩 Registered Events
    registeredEvents.forEach((ev) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${ev.eventId}</td>
        <td>${ev.title}</td>
        <td>${ev.description}</td>
        <td>${ev.location}</td>
        <td>${ev.event_date}</td>
        <td>${ev.reg_start_date}</td>
        <td>${ev.reg_end_date}</td>
        <td>${ev.organizer}</td>
        <td>${ev.status}</td>
        <td><button class="btn btn-sm btn-info" onclick="openFeedback(${ev.id})">Give Feedback</button></td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error(err);
    tbody.innerHTML = "<tr><td colspan='10'>Error loading events.</td></tr>";
  }
}

// INLINE UPDATE
async function saveInlineEdit(id, btn) {
  const row = btn.closest("tr");
  const data = {};
  row.querySelectorAll("[contenteditable]").forEach((cell) => {
    data[cell.dataset.field] = cell.innerText.trim();
  });

  try {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
    if (res.ok) alert("✅ Event Updated!");
  } catch {
    alert("⚠️ Update failed!");
  }
}

// DELETE
async function deleteEvent(id) {
  if (!confirm("Are you sure you want to delete this event?")) return;
  try {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      alert("✅ Event Deleted!");
      loadEvents();
    }
  } catch {
    alert("⚠️ Delete failed!");
  }
}

// FEEDBACK
function openFeedback(eventId) {
  window.location.href = `feedback.html?event=${eventId}`;
}

async function loadFeedback() {
  const tbody = document.getElementById("feedbackTableBody");
  tbody.innerHTML = "<tr><td colspan='4'>Loading...</td></tr>";
  try {
    const res = await fetch(`${API_BASE}/feedback`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const feedbacks = await res.json();
    tbody.innerHTML = "";
    feedbacks.forEach((f) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${f.eventTitle}</td>
        <td>${f.username}</td>
        <td>${f.comment}</td>
        <td>${f.rating}</td>
      `;
      tbody.appendChild(row);
    });
  } catch {
    tbody.innerHTML = "<tr><td colspan='4'>Error loading feedback.</td></tr>";
  }
}



*/






// ==================== CONFIG ====================
const API_BASE = "http://localhost:5000/api";
const token = localStorage.getItem("jwtToken"); // must be set after login
const userId = localStorage.getItem("userId"); // set after login
const username = localStorage.getItem("username") || "You";

let allEvents = [];
let myRegistrations = [];

// THEME
/*
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const dark = document.body.classList.contains("dark-mode");
  themeIcon.className = dark ? "fas fa-sun" : "fas fa-moon";
  localStorage.setItem("theme", dark ? "dark" : "light");
});
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.className = "fas fa-sun";
  }
  loadMyRegistrations().then(loadEvents);
});

// ==================== AUTH PROTECTION ====================
// Redirect if not logged in
if (!localStorage.getItem("jwtToken")) {
  window.location.href = "login.html";
}*/

// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById("themeToggle");

// Load saved theme from localStorage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️";
}

// Toggle theme on click
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

// ==================== LOGOUT FUNCTION ====================
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.clear();
    window.location.href = "login.html";
  }
});



// TABS
document.querySelectorAll(".tab-link").forEach(tab => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".tab-link").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.add("d-none"));
    const id = tab.dataset.tab;
    document.getElementById(id).classList.remove("d-none");
    tab.classList.add("active");
    if (id === "viewEvents") loadEvents();
    if (id === "myRegistrations") loadMyRegistrations();
    if (id === "feedbackTab") loadFeedback();
  });
});

// CREATE EVENT
document.getElementById("createEventForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const payload = {
    title: fd.get("title"),
    description: fd.get("description"),
    location: fd.get("location"),
    event_date: fd.get("eventDate"),
    reg_start_date: fd.get("regStartDate"),
    reg_end_date: fd.get("regEndDate"),
    status: fd.get("status"),
    // frontend passes organizer_display, backend will use req.user.id to set organizer_id
    organizer_display: fd.get("organizer")
  };

  try {
    const res = await fetch(`${API_BASE}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      alert("✅ Event created successfully!");
      e.target.reset();
      // switch to view tab
      document.querySelector('[data-tab="viewEvents"]').click();
      await loadEvents();
    } else {
      const d = await res.json();
      alert("❌ " + (d.message || "Failed to create"));
    }
  } catch (err) {
    console.error("Create error:", err);
    alert("⚠️ Server error.");
  }
});

// SEARCH & FILTER
document.getElementById("eventSearch").addEventListener("input", filterEvents);
document.getElementById("statusFilter").addEventListener("change", filterEvents);
function filterEvents() {
  const q = document.getElementById("eventSearch").value.toLowerCase();
  const status = document.getElementById("statusFilter").value;
  const filtered = allEvents.filter(ev => {
    const matchQ = (ev.title || "").toLowerCase().includes(q) ||
                   (ev.location || "").toLowerCase().includes(q) ||
                   (ev.status || "").toLowerCase().includes(q);
    const matchStatus = !status || (ev.status === status);
    return matchQ && matchStatus;
  });
  renderEvents(filtered);
}

// LOAD EVENTS
async function loadEvents() {
  const tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = "<tr><td colspan='10'>Loading...</td></tr>";

  try {
    const res = await fetch(`${API_BASE}/events`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) {
      tbody.innerHTML = "<tr><td colspan='10'>Failed to load events</td></tr>";
      return;
    }
    const data = await res.json();
    const events = Array.isArray(data) ? data : (data.data || []);
    allEvents = events;
    renderEvents(events);
  } catch (err) {
    console.error("Load events error:", err);
    tbody.innerHTML = "<tr><td colspan='10'>Error loading events</td></tr>";
  }
}

function renderEvents(events) {
  const tbody = document.getElementById("eventTableBody");
  tbody.innerHTML = "";

  if (!events || events.length === 0) {
    tbody.innerHTML = "<tr><td colspan='10' class='text-center'>No events</td></tr>";
    return;
  }

  events.forEach(ev => {
    const id = ev.event_id ?? ev.id;
    const organizerName = ev.organizer_name || ev.organizer_display || ev.organizer || "Unknown";
    const isOwner = (String(ev.organizer_id || "") === String(userId)) || (organizerName.toLowerCase() === (username || "").toLowerCase());
    const isRegistered = myRegistrations.some(r => String(r.event_id) === String(id));
    const eventOver = ev.event_date ? new Date(ev.event_date) < new Date() : false;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${id}</td>
      <td ${isOwner ? 'contenteditable="true" data-field="title"' : ""}>${escapeHtml(ev.title || "")}</td>
      <td ${isOwner ? 'contenteditable="true" data-field="description"' : ""}>${escapeHtml(ev.description || "")}</td>
      <td ${isOwner ? 'contenteditable="true" data-field="location"' : ""}>${escapeHtml(ev.location || "")}</td>
      <td ${isOwner ? 'contenteditable="true" data-field="event_date"' : ""}>${formatDate(ev.event_date)}</td>
      <td ${isOwner ? 'contenteditable="true" data-field="reg_start_date"' : ""}>${formatDate(ev.reg_start_date)}</td>
      <td ${isOwner ? 'contenteditable="true" data-field="reg_end_date"' : ""}>${formatDate(ev.reg_end_date)}</td>
      <td>${escapeHtml(organizerName)}</td>
      <td ${isOwner ? 'contenteditable="true" data-field="status"' : ""}>${escapeHtml(ev.status || "")}</td>
      <td class="text-center" id="actions-${id}"></td>
    `;
    tbody.appendChild(tr);

    const actions = document.getElementById(`actions-${id}`);
    // Owner controls: Update (saves all editable fields) + Delete
    if (isOwner) {
      actions.innerHTML = `
        <button class="btn btn-warning btn-md me-2" onclick="saveInlineEdit(${id}, this)"><i class="fas fa-save"></i> Update</button>
        <button class="btn btn-danger btn-md" onclick="deleteEvent(${id})"><i class="fas fa-trash"></i> Delete</button>
      `;
      // attach blur handler for each editable cell to update field on blur (optional)
      tr.querySelectorAll('[contenteditable]').forEach(cell => {
        cell.addEventListener('blur', async () => {
          // auto-save only that field (but UI Save button saves all)
          const field = cell.dataset.field;
          const value = cell.innerText.trim();
          // for date fields, if formatted, just send value as-is (backend will accept)
          await updateEventField(id, field, value);
        });
      });
    }
    // Participant controls
    else if (isRegistered && eventOver) {
      actions.innerHTML = `<button class="btn btn-info btn-md" onclick="openFeedbackModal(${id})"><i class="fas fa-comment"></i> Feedback</button>`;
    } else if (!isRegistered) {
      actions.innerHTML = `<button class="btn btn-success btn-md" onclick="openRegisterModal(${id})"><i class="fas fa-user-plus"></i> Register</button>`;
    } else {
      actions.innerHTML = `<span class="badge bg-secondary">Registered</span>`;
    }
  });
}

// utility: escape html for safety in injection
function escapeHtml(str) {
  return (str + "").replace(/[&<>"']/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

// INLINE SAVE: gather all contenteditable fields from row and PUT them
async function saveInlineEdit(id, btn) {
  const row = btn.closest("tr");
  const payload = {};
  row.querySelectorAll('[contenteditable]').forEach(cell => {
    const field = cell.dataset.field;
    let val = cell.innerText.trim();
    // for date fields formatted like YYYY-MM-DD keep as-is
    payload[field] = val;
  });

  try {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      alert("✅ Event updated");
      await loadEvents();
    } else {
      const d = await res.json();
      alert("❌ " + (d.message || "Update failed"));
    }
  } catch (err) {
    console.error("Update error:", err);
    alert("⚠️ Update error");
  }
}

// update single field (blur)
async function updateEventField(id, field, value) {
  try {
    const body = { [field]: value };
    await fetch(`${API_BASE}/events/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(body)
    });
  } catch (err) {
    console.error("update field error", err);
  }
}

// DELETE
async function deleteEvent(id) {
  if (!confirm("Are you sure?")) return;
  try {
    const res = await fetch(`${API_BASE}/events/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      alert("🗑️ Deleted");
      await loadEvents();
    } else {
      const d = await res.json();
      alert("❌ " + (d.message || "Delete failed"));
    }
  } catch (err) {
    console.error("Delete error:", err);
  }
}

// REGISTRATIONS
const registerModal = new bootstrap.Modal(document.getElementById("registerModal"));
function openRegisterModal(eventId) {
  document.getElementById("registerEventId").value = eventId;
  // prefill name/email if available
  document.getElementById("regName").value = localStorage.getItem("username") || "";
  document.getElementById("regEmail").value = localStorage.getItem("userEmail") || "";
  registerModal.show();
}

document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const event_id = document.getElementById("registerEventId").value;
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;

  try {
    const res = await fetch(`${API_BASE}/registrations`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ event_id, user_id: userId, name, email })
    });
    const data = await res.json();
    if (res.ok) {
      alert("✅ Registered — confirmation email sent");
      registerModal.hide();
      await loadMyRegistrations();
      await loadEvents();
    } else {
      alert("❌ " + (data.message || "Registration failed"));
    }
  } catch (err) {
    console.error("Register error:", err);
    alert("⚠️ Registration error");
  }
});

// load user's registrations
async function loadMyRegistrations() {
  const tbody = document.getElementById("registrationTableBody");
  if (!tbody) return;
  tbody.innerHTML = "<tr><td colspan='4'>Loading...</td></tr>";
  try {
    const res = await fetch(`${API_BASE}/registrations/mine`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) {
      tbody.innerHTML = "<tr><td colspan='4'>Failed</td></tr>";
      return;
    }
    const data = await res.json();
    const regs = Array.isArray(data) ? data : (data.data || []);
    myRegistrations = regs;
    tbody.innerHTML = "";
    if (!regs.length) {
      tbody.innerHTML = "<tr><td colspan='4' class='text-center'>No registrations</td></tr>";
      return;
    }
    regs.forEach(r => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${escapeHtml(r.title || r.eventTitle)}</td>
        <td>${formatDate(r.event_date)}</td>
        <td>${escapeHtml(r.location)}</td>
        <td>${new Date(r.timestamp || r.registered_at || r.registeredAt).toLocaleString()}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error("loadMyRegistrations error:", err);
    tbody.innerHTML = "<tr><td colspan='4'>Error</td></tr>";
  }
}

// FEEDBACK
const feedbackModal = new bootstrap.Modal(document.getElementById("feedbackModal"));
function openFeedbackModal(eventId) {
  // ensure registered & event over
  const ev = allEvents.find(e => String(e.event_id) === String(eventId));
  const reg = myRegistrations.find(r => String(r.event_id) === String(eventId));
  if (!reg) return alert("You must register before giving feedback.");
  if (ev && ev.event_date && new Date(ev.event_date) > new Date()) return alert("Feedback allowed only after event date.");
  document.getElementById("feedbackEventId").value = eventId;
  document.getElementById("feedbackComment").value = "";
  document.getElementById("feedbackRating").value = "";
  feedbackModal.show();
}

document.getElementById("feedbackForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    event_id: document.getElementById("feedbackEventId").value,
    user_id: userId,
    comment: document.getElementById("feedbackComment").value,
    rating: parseInt(document.getElementById("feedbackRating").value, 10)
  };
  try {
    const res = await fetch(`${API_BASE}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok) {
      alert("✅ Feedback sent");
      feedbackModal.hide();
      loadFeedback();
    } else {
      alert("❌ " + (data.message || "Failed"));
    }
  } catch (err) {
    console.error("Feedback error:", err);
    alert("⚠️ Feedback error");
  }
});

// load feedback list
async function loadFeedback() {
  const tbody = document.getElementById("feedbackTableBody");
  tbody.innerHTML = "<tr><td colspan='5'>Loading...</td></tr>";
  try {
    const res = await fetch(`${API_BASE}/feedback`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) {
      tbody.innerHTML = "<tr><td colspan='5'>Failed to load</td></tr>";
      return;
    }
    const data = await res.json();
    const feedbacks = Array.isArray(data) ? data : (data.data || []);
    tbody.innerHTML = "";
    if (!feedbacks.length) {
      tbody.innerHTML = "<tr><td colspan='5' class='text-center'>No feedback</td></tr>";
      return;
    }
    feedbacks.forEach(f => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${escapeHtml(f.title || f.event_title || f.eventTitle || 'N/A')}</td>
        <td>${escapeHtml(f.username || f.user_name || 'Anonymous')}</td>
        <td>${escapeHtml(f.comment)}</td>
        <td>${f.rating} ⭐</td>
        <td>${new Date(f.timestamp || f.time || f.created_at || Date.now()).toLocaleString()}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error("loadFeedback error:", err);
    tbody.innerHTML = "<tr><td colspan='5'>Error</td></tr>";
  }
}

// HELPERS
function formatDate(d) {
  if (!d) return "-";
  const dt = new Date(d);
  if (isNaN(dt)) return d;
  return dt.toISOString().split("T")[0];
}
