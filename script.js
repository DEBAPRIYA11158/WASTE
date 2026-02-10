// Waste Management Tracker Application
class WasteTracker {
    constructor() {
        this.records = this.loadRecords();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderRecords();
        this.updateStats();
        this.setDefaultDate();
        this.setupModal();
    }

    setupEventListeners() {
        const form = document.getElementById('wasteForm');
        const clearAllBtn = document.getElementById('clearAll');
        const requestCleanupBtn = document.getElementById('requestCleanup');
        const cleanupForm = document.getElementById('cleanupForm');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addRecord();
        });

        clearAllBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all records?')) {
                this.clearAllRecords();
            }
        });

        requestCleanupBtn.addEventListener('click', () => {
            this.openModal();
        });

        cleanupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitCleanupRequest();
        });
    }

    setupModal() {
        const modal = document.getElementById('cleanupModal');
        const closeBtn = document.querySelector('.close');

        closeBtn.addEventListener('click', () => {
            this.closeModal();
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });

        // Set minimum date to today
        const dateInput = document.getElementById('cleanupPreferredDate');
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        dateInput.value = today;
    }

    openModal() {
        const modal = document.getElementById('cleanupModal');
        modal.style.display = 'block';
    }

    closeModal() {
        const modal = document.getElementById('cleanupModal');
        modal.style.display = 'none';
    }

    submitCleanupRequest() {
        const name = document.getElementById('cleanupName').value;
        const phone = document.getElementById('cleanupPhone').value;
        const address = document.getElementById('cleanupAddress').value;
        const preferredDate = document.getElementById('cleanupPreferredDate').value;

        // Calculate guaranteed completion date (3 business days)
        const completionDate = this.calculateCompletionDate(preferredDate);

        // Generate request ID
        const requestId = this.generateRequestId();

        // Save cleanup request
        const request = {
            id: Date.now(),
            requestId,
            name,
            phone,
            address,
            preferredDate,
            completionDate,
            status: 'pending',
            submittedAt: new Date().toISOString()
        };

        this.saveCleanupRequest(request);

        // Store for confirmation page
        localStorage.setItem('latestServiceRequest', JSON.stringify(request));

        // Show success message
        this.showNotification('✅ Request submitted successfully! Redirecting to confirmation...', 'success');

        // Reset form and close modal
        document.getElementById('cleanupForm').reset();
        this.closeModal();

        // Redirect to confirmation page after a short delay
        setTimeout(() => {
            window.location.href = 'confirmation.html';
        }, 1500);
    }

    generateRequestId() {
        const year = new Date().getFullYear();
        const random = Math.floor(Math.random() * 9000) + 1000;
        return `#WMT-${year}-${random}`;
    }

    calculateCompletionDate(startDate) {
        const date = new Date(startDate);
        let businessDays = 0;
        
        while (businessDays < 3) {
            date.setDate(date.getDate() + 1);
            const dayOfWeek = date.getDay();
            // Skip weekends (0 = Sunday, 6 = Saturday)
            if (dayOfWeek !== 0 && dayOfWeek !== 6) {
                businessDays++;
            }
        }
        
        return date.toISOString().split('T')[0];
    }

    saveCleanupRequest(request) {
        const requests = this.loadCleanupRequests();
        requests.push(request);
        localStorage.setItem('cleanupRequests', JSON.stringify(requests));
    }

    loadCleanupRequests() {
        const saved = localStorage.getItem('cleanupRequests');
        return saved ? JSON.parse(saved) : [];
    }

    setDefaultDate() {
        const dateInput = document.getElementById('wasteDate');
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
    }

    addRecord() {
        const type = document.getElementById('wasteType').value;
        const weight = parseFloat(document.getElementById('wasteWeight').value);
        const location = document.getElementById('wasteLocation').value;
        const date = document.getElementById('wasteDate').value;
        const notes = document.getElementById('wasteNotes').value;

        const record = {
            id: Date.now(),
            type,
            weight,
            location,
            date,
            notes,
            timestamp: new Date().toISOString()
        };

        this.records.unshift(record);
        this.saveRecords();
        this.renderRecords();
        this.updateStats();
        this.resetForm();
    }

    deleteRecord(id) {
        this.records = this.records.filter(record => record.id !== id);
        this.saveRecords();
        this.renderRecords();
        this.updateStats();
    }

    clearAllRecords() {
        this.records = [];
        this.saveRecords();
        this.renderRecords();
        this.updateStats();
    }

    renderRecords() {
        const recordsList = document.getElementById('recordsList');
        
        if (this.records.length === 0) {
            recordsList.innerHTML = '<div class="empty-state">No waste records yet. Add your first entry!</div>';
            return;
        }

        recordsList.innerHTML = this.records.map(record => `
            <div class="record-item ${record.type}">
                <button class="delete-btn" onclick="tracker.deleteRecord(${record.id})">Delete</button>
                <div class="record-header">
                    <span class="record-type">${record.type}</span>
                    <span class="record-weight">${record.weight} kg</span>
                </div>
                <div class="record-details">📍 ${record.location}</div>
                <div class="record-details">📅 ${this.formatDate(record.date)}</div>
                ${record.notes ? `<div class="record-notes">${record.notes}</div>` : ''}
            </div>
        `).join('');
    }

    updateStats() {
        const stats = {
            total: 0,
            recyclable: 0,
            nonRecyclable: 0,
            organic: 0
        };

        this.records.forEach(record => {
            stats.total += record.weight;
            
            if (record.type === 'recyclable') {
                stats.recyclable += record.weight;
            } else if (record.type === 'non-recyclable') {
                stats.nonRecyclable += record.weight;
            } else if (record.type === 'organic') {
                stats.organic += record.weight;
            }
        });

        document.getElementById('totalWaste').textContent = `${stats.total.toFixed(1)} kg`;
        document.getElementById('recyclableWaste').textContent = `${stats.recyclable.toFixed(1)} kg`;
        document.getElementById('nonRecyclableWaste').textContent = `${stats.nonRecyclable.toFixed(1)} kg`;
        document.getElementById('organicWaste').textContent = `${stats.organic.toFixed(1)} kg`;
    }

    formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    resetForm() {
        document.getElementById('wasteForm').reset();
        this.setDefaultDate();
    }

    saveRecords() {
        localStorage.setItem('wasteRecords', JSON.stringify(this.records));
    }

    loadRecords() {
        const saved = localStorage.getItem('wasteRecords');
        return saved ? JSON.parse(saved) : [];
    }
}

// Initialize the application
const tracker = new WasteTracker();

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);