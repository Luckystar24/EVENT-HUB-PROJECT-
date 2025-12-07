
// Theme Toggle
/*const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}*/
// Common theme script — include in all pages


/*

 const themeToggle = document.getElementById('themeToggle');

    function applyTheme(theme) {
      if(theme === 'dark') document.body.classList.add('dark-mode');
      else document.body.classList.remove('dark-mode');
      themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
      localStorage.setItem('theme', theme);
    }

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Toggle theme
    themeToggle.addEventListener('click', () => {
      const current = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Example events
    const events = [
      { name: "Tech Symposium", description: "Showcase of latest innovations." },
      { name: "Art Expo", description: "Experience modern creativity." },
      { name: "Music Fest", description: "Live performances by artists." }
    ];

    const container = document.getElementById('eventCards');
    function displayEvents(list) {
      container.innerHTML = '';
      list.forEach(ev => {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `<h3>${ev.name}</h3><p>${ev.description}</p>`;
        container.appendChild(card);
      });
    }

    displayEvents(events);

    // Event Search
    document.getElementById('eventSearch').addEventListener('input', (e) => {
      const filtered = events.filter(ev => ev.name.toLowerCase().includes(e.target.value.toLowerCase()));
      displayEvents(filtered);
    });
    /*










const themeToggle = document.getElementById('themeToggle');

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  if (themeToggle) themeToggle.textContent = '☀️';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}


// Events Data
const events = [
  { name: "Tech Symposium", description: "Showcase of latest innovations." },
  { name: "Art Expo", description: "Experience modern creativity." },
  { name: "Music Fest", description: "Live performances by artists." }
];

const container = document.getElementById('eventCards');

function displayEvents(list) {
  container.innerHTML = '';
  list.forEach(ev => {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <h3>${ev.name}</h3>
      <p>${ev.description}</p>
    `;
    container.appendChild(card);
  });
}

// Initial display
displayEvents(events);

// Search Filter
document.getElementById('eventSearch').addEventListener('input', (e) => {
  const filtered = events.filter(ev => ev.name.toLowerCase().includes(e.target.value.toLowerCase()));
  displayEvents(filtered);
});


*/





// Theme toggle
const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme){
  if(theme==='dark') document.body.classList.add('dark-mode');
  else document.body.classList.remove('dark-mode');
  if(themeToggle) themeToggle.textContent = theme==='dark'?'☀️':'🌙';
  localStorage.setItem('theme', theme);
}

// Apply saved theme on load
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

// Toggle theme
if(themeToggle){
  themeToggle.addEventListener('click', ()=>{
    const current = document.body.classList.contains('dark-mode')?'dark':'light';
    applyTheme(current==='dark'?'light':'dark');
  });
}

// Events display
const events = [
  { name: "Tech Symposium", description: "Showcase of latest innovations." },
  { name: "Art Expo", description: "Experience modern creativity." },
  { name: "Music Fest", description: "Live performances by artists." }
];

const container = document.getElementById('eventCards');
if(container){
  function displayEvents(list){
    container.innerHTML='';
    list.forEach(ev=>{
      const card = document.createElement('div');
      card.className='event-card';
      card.innerHTML=`<h3>${ev.name}</h3><p>${ev.description}</p>`;
      container.appendChild(card);
    });
  }
  displayEvents(events);

  // Search filter
  const searchInput = document.getElementById('eventSearch');
  if(searchInput){
    searchInput.addEventListener('input', e=>{
      const filtered = events.filter(ev=>ev.name.toLowerCase().includes(e.target.value.toLowerCase()));
      displayEvents(filtered);
    });
  }
}