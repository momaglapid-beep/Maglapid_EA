// Navigation Logic
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active-section'));

    // Show target section
    document.getElementById(sectionId).classList.add('active-section');

    // Update Sidebar Active Class
    const navLinks = document.querySelectorAll('.nav-links li');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Add active to current click
    event.currentTarget.classList.add('active');
}

// PUMS Form Logic
document.getElementById('pumsForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('consumerId').value;
    const reading = document.getElementById('meterReading').value;
    const issue = document.getElementById('issueFlag').value;
    const date = new Date().toLocaleTimeString();

    const tbody = document.getElementById('pumsTableBody');
    const row = document.createElement('tr');
    
    // Color logic for status
    const statusColor = issue === 'Normal' ? '#238636' : '#da3633';

    row.innerHTML = `
        <td>${id}</td>
        <td>${reading} kWh</td>
        <td style="color: ${statusColor}; font-weight:bold;">${issue}</td>
        <td style="color: #8b949e;">${date}</td>
    `;
    
    tbody.prepend(row);
    this.reset();
});

// ORS Form Logic
document.getElementById('orsForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const location = document.getElementById('outageLocation').value;
    const type = document.getElementById('outageType').value;
    const ticket = 'TICKET-' + Math.floor(Math.random() * 9000 + 1000);

    const list = document.getElementById('outageList');
    const item = document.createElement('li');
    item.className = 'outage-item';
    item.style.padding = '10px 0';
    item.style.borderBottom = '1px solid #30363d';
    
    item.innerHTML = `
        <div style="display:flex; justify-content:space-between;">
            <span><strong style="color:#8b949e">#${ticket}</strong><br>${location} - ${type}</span>
            <span class="status-badge pending">QUEUED</span>
        </div>
    `;
    
    list.prepend(item);
    this.reset();
});

// BPG Logic
function payBill(statusId) {
    const badge = document.getElementById(statusId);
    if(badge.classList.contains('paid')) return;

    if(confirm('Authorize payment transaction?')) {
        badge.textContent = "VERIFYING...";
        badge.style.opacity = "0.7";
        
        setTimeout(() => {
            badge.textContent = "PAID";
            badge.classList.remove('unpaid');
            badge.classList.add('paid');
            badge.style.opacity = "1";
        }, 800);
    }
}