// Admin Dashboard JS Logic

const navTourists = document.getElementById('nav-tourists');
const navContacts = document.getElementById('nav-contacts');
const pageTitle = document.getElementById('page-title');
const touristsContainer = document.getElementById('tourists-container');
const contactsContainer = document.getElementById('contacts-container');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');

// State
let currentTab = 'tourists'; // 'tourists' or 'contacts'

// Switch Tabs
function switchTab(tab) {
    currentTab = tab;
    
    if (tab === 'tourists') {
        pageTitle.innerText = 'Tourist Registrations';
        touristsContainer.classList.remove('hidden');
        contactsContainer.classList.add('hidden');
        
        // Update Nav styling
        navTourists.className = 'w-full flex items-center gap-3 px-4 py-3 bg-emerald-500/20 text-emerald-400 rounded-xl transition-colors';
        navContacts.className = 'w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-slate-200 rounded-xl transition-colors';
        
        fetchTourists();
    } else {
        pageTitle.innerText = 'Contact Messages';
        touristsContainer.classList.add('hidden');
        contactsContainer.classList.remove('hidden');
        
        // Update Nav styling
        navContacts.className = 'w-full flex items-center gap-3 px-4 py-3 bg-emerald-500/20 text-emerald-400 rounded-xl transition-colors';
        navTourists.className = 'w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-slate-200 rounded-xl transition-colors';
        
        fetchContacts();
    }
}

navTourists.addEventListener('click', () => switchTab('tourists'));
navContacts.addEventListener('click', () => switchTab('contacts'));

// Helper to format date
const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    });
};

const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute:'2-digit'
    });
};

// Fetch Tourists
async function fetchTourists() {
    showLoading();
    try {
        // Simulate network delay
        await new Promise(r => setTimeout(r, 600));
        
        const data = JSON.parse(localStorage.getItem('tourists') || '[]');
        // Sort descending by date
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        const tbody = document.getElementById('tourists-table-body');
        tbody.innerHTML = '';
        
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="p-8 text-center text-slate-500">No registrations found.</td></tr>';
        } else {
            data.forEach(tourist => {
                const tr = document.createElement('tr');
                tr.className = 'hover:bg-slate-50 transition-colors';
                tr.innerHTML = `
                    <td class="p-4">
                        <div class="font-medium text-slate-800">${tourist.fullName}</div>
                    </td>
                    <td class="p-4 text-sm">
                        <div class="text-slate-800"><i data-lucide="mail" class="inline w-3 h-3 mr-1 text-slate-400"></i>${tourist.email}</div>
                        <div class="text-slate-500 mt-1"><i data-lucide="phone" class="inline w-3 h-3 mr-1 text-slate-400"></i>${tourist.phone}</div>
                    </td>
                    <td class="p-4 text-slate-600">${tourist.country}</td>
                    <td class="p-4 text-slate-600 font-medium">${formatDate(tourist.visitDate)}</td>
                    <td class="p-4 text-center">
                        <span class="inline-flex items-center justify-center px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
                            ${tourist.visitorsCount}
                        </span>
                    </td>
                    <td class="p-4 text-sm text-slate-500">${formatDateTime(tourist.createdAt)}</td>
                `;
                tbody.appendChild(tr);
            });
        }
        lucide.createIcons();
    } catch (error) {
        showError('Could not connect to the backend to fetch registrations.');
    } finally {
        hideLoading();
    }
}

// Fetch Contacts
async function fetchContacts() {
    showLoading();
    try {
        // Simulate network delay
        await new Promise(r => setTimeout(r, 600));

        const data = JSON.parse(localStorage.getItem('contacts') || '[]');
        // Sort descending by date
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        const tbody = document.getElementById('contacts-table-body');
        tbody.innerHTML = '';
        
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" class="p-8 text-center text-slate-500">No messages found.</td></tr>';
        } else {
            data.forEach(contact => {
                const tr = document.createElement('tr');
                tr.className = 'hover:bg-slate-50 transition-colors';
                tr.innerHTML = `
                    <td class="p-4 align-top">
                        <div class="font-medium text-slate-800">${contact.fullName}</div>
                        <div class="text-sm text-slate-500 mt-1">${contact.email}</div>
                    </td>
                    <td class="p-4 text-slate-600 text-sm whitespace-pre-wrap">${contact.message}</td>
                    <td class="p-4 text-sm text-slate-500 align-top">${formatDateTime(contact.createdAt)}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    } catch (error) {
        showError('Could not connect to the backend to fetch messages.');
    } finally {
        hideLoading();
    }
}

function showLoading() {
    loading.classList.remove('hidden');
    errorMessage.classList.add('hidden');
    if (currentTab === 'tourists') document.getElementById('tourists-table-body').innerHTML = '';
    if (currentTab === 'contacts') document.getElementById('contacts-table-body').innerHTML = '';
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError(msg) {
    errorMessage.classList.remove('hidden');
    errorText.innerText = msg;
}

// Initial fetch
fetchTourists();
