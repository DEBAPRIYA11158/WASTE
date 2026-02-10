// Confirmation Page Functionality
class ConfirmationPage {
    constructor() {
        this.init();
    }

    init() {
        this.loadServiceDetails();
        this.setupEventListeners();
        this.startAnimations();
    }

    loadServiceDetails() {
        // Get service details from localStorage or URL parameters
        const serviceData = this.getServiceData();
        
        if (serviceData) {
            this.populateDetails(serviceData);
        } else {
            // Use demo data if no service data found
            this.populateDemoData();
        }
    }

    getServiceData() {
        // Try to get from localStorage first
        const stored = localStorage.getItem('latestServiceRequest');
        if (stored) {
            return JSON.parse(stored);
        }

        // Try to get from URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('requestId')) {
            return {
                requestId: urlParams.get('requestId'),
                name: urlParams.get('name'),
                phone: urlParams.get('phone'),
                address: urlParams.get('address'),
                preferredDate: urlParams.get('preferredDate'),
                completionDate: urlParams.get('completionDate')
            };
        }

        return null;
    }

    populateDetails(data) {
        document.getElementById('requestId').textContent = data.requestId || this.generateRequestId();
        document.getElementById('customerName').textContent = data.name || 'N/A';
        document.getElementById('customerPhone').textContent = data.phone || 'N/A';
        document.getElementById('serviceAddress').textContent = data.address || 'N/A';
        document.getElementById('preferredDate').textContent = this.formatDate(data.preferredDate) || 'N/A';
        document.getElementById('completionDate').textContent = this.formatDate(data.completionDate) || 'N/A';
    }

    populateDemoData() {
        const demoData = {
            requestId: this.generateRequestId(),
            name: 'John Doe',
            phone: '+91 9876543210',
            address: '123 Green Street, Eco City, State 12345',
            preferredDate: new Date().toISOString().split('T')[0],
            completionDate: this.calculateCompletionDate(new Date().toISOString().split('T')[0])
        };
        
        this.populateDetails(demoData);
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
            if (dayOfWeek !== 0 && dayOfWeek !== 6) {
                businessDays++;
            }
        }
        
        return date.toISOString().split('T')[0];
    }

    formatDate(dateString) {
        if (!dateString) return 'N/A';
        
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    setupEventListeners() {
        const downloadBtn = document.getElementById('downloadBtn');
        const trackBtn = document.getElementById('trackBtn');
        const backBtn = document.getElementById('backBtn');

        downloadBtn.addEventListener('click', () => {
            this.downloadConfirmation();
        });

        trackBtn.addEventListener('click', () => {
            this.trackService();
        });

        backBtn.addEventListener('click', () => {
            this.goBackToDashboard();
        });
    }

    startAnimations() {
        // Animate timeline items with delay
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.animation = `fadeInLeft 0.6s ease both`;
            }, index * 200);
        });

        // Animate service detail cards
        const detailCards = document.querySelectorAll('.detail-card');
        detailCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.animation = `fadeInUp 0.6s ease both`;
            }, index * 100);
        });
    }

    downloadConfirmation() {
        const requestId = document.getElementById('requestId').textContent;
        const customerName = document.getElementById('customerName').textContent;
        const preferredDate = document.getElementById('preferredDate').textContent;
        const completionDate = document.getElementById('completionDate').textContent;
        const address = document.getElementById('serviceAddress').textContent;

        // Create confirmation content
        const confirmationContent = `
WASTE MANAGEMENT TRACKER
Service Confirmation

Request ID: ${requestId}
Customer: ${customerName}
Preferred Date: ${preferredDate}
Guaranteed Completion: ${completionDate}
Address: ${address}

Our team will contact you within 24 hours.
Service guaranteed within 3 business days.

Thank you for choosing eco-friendly waste management!

Contact: 1-800-WASTE-MGT
Email: support@wastetracker.com
        `;

        // Create and download file
        const blob = new Blob([confirmationContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `waste-service-confirmation-${requestId.replace('#', '').replace(/-/g, '')}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        this.showNotification('Confirmation downloaded successfully!', 'success');
    }

    trackService() {
        const requestId = document.getElementById('requestId').textContent;
        
        // In a real application, this would redirect to a tracking page
        this.showNotification(`Tracking service for ${requestId}. Feature coming soon!`, 'info');
        
        // Simulate tracking functionality
        setTimeout(() => {
            alert(`Service Status for ${requestId}:\n\n✅ Request Received\n🔄 Team Assigned\n📞 Contact Scheduled\n⏳ Awaiting Service Date`);
        }, 1000);
    }

    goBackToDashboard() {
        // Clear any stored service data
        localStorage.removeItem('latestServiceRequest');
        
        // Redirect to main dashboard
        window.location.href = 'index.html';
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            font-weight: 600;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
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

    @keyframes fadeInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Initialize confirmation page
const confirmationPage = new ConfirmationPage();