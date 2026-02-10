// OTP Verification System
class OTPVerification {
    constructor() {
        this.phoneNumber = '';
        this.countryCode = '';
        this.generatedOTP = '';
        this.timer = null;
        this.timeLeft = 60;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupOTPInputs();
    }

    setupEventListeners() {
        const phoneForm = document.getElementById('phoneForm');
        const otpForm = document.getElementById('otpForm');
        const resendBtn = document.getElementById('resendBtn');
        const changeNumberBtn = document.getElementById('changeNumberBtn');
        const continueBtn = document.getElementById('continueBtn');

        phoneForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.sendOTP();
        });

        otpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.verifyOTP();
        });

        resendBtn.addEventListener('click', () => {
            this.resendOTP();
        });

        changeNumberBtn.addEventListener('click', () => {
            this.changeNumber();
        });

        continueBtn.addEventListener('click', () => {
            this.continueToDashboard();
        });

        // Phone number input validation
        const phoneInput = document.getElementById('phoneNumber');
        phoneInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }

    setupOTPInputs() {
        const inputs = document.querySelectorAll('.otp-input');

        inputs.forEach((input, index) => {
            // Auto-focus next input
            input.addEventListener('input', (e) => {
                const value = e.target.value;
                
                if (value.length === 1) {
                    input.classList.add('filled');
                    if (index < inputs.length - 1) {
                        inputs[index + 1].focus();
                    }
                } else {
                    input.classList.remove('filled');
                }

                // Only allow numbers
                e.target.value = value.replace(/[^0-9]/g, '');
            });

            // Handle backspace
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !input.value && index > 0) {
                    inputs[index - 1].focus();
                    inputs[index - 1].value = '';
                    inputs[index - 1].classList.remove('filled');
                }
            });

            // Handle paste
            input.addEventListener('paste', (e) => {
                e.preventDefault();
                const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '');
                
                if (pastedData.length === 6) {
                    inputs.forEach((inp, idx) => {
                        inp.value = pastedData[idx] || '';
                        if (inp.value) {
                            inp.classList.add('filled');
                        }
                    });
                    inputs[5].focus();
                }
            });
        });
    }

    sendOTP() {
        const phoneInput = document.getElementById('phoneNumber');
        const countryCodeSelect = document.getElementById('countryCode');

        this.phoneNumber = phoneInput.value;
        this.countryCode = countryCodeSelect.value;

        if (this.phoneNumber.length < 10) {
            this.showNotification('Please enter a valid phone number', 'error');
            return;
        }

        // Generate random 6-digit OTP
        this.generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
        
        // In production, send OTP via SMS API
        console.log('Generated OTP:', this.generatedOTP);
        
        // Show OTP in console for demo purposes
        this.showNotification(`OTP sent successfully! (Demo OTP: ${this.generatedOTP})`, 'success');

        // Update display phone number
        const displayPhone = document.getElementById('displayPhone');
        displayPhone.textContent = `${this.countryCode} ${this.phoneNumber}`;

        // Switch to OTP section
        this.showSection('otpSection');
        
        // Start timer
        this.startTimer();

        // Focus first OTP input
        document.querySelector('.otp-input').focus();
    }

    verifyOTP() {
        const inputs = document.querySelectorAll('.otp-input');
        const enteredOTP = Array.from(inputs).map(input => input.value).join('');

        if (enteredOTP.length !== 6) {
            this.showNotification('Please enter complete OTP', 'error');
            return;
        }

        // Verify OTP
        if (enteredOTP === this.generatedOTP) {
            this.stopTimer();
            this.showNotification('OTP verified successfully!', 'success');
            
            // Save verification status
            localStorage.setItem('otpVerified', 'true');
            localStorage.setItem('verifiedPhone', `${this.countryCode}${this.phoneNumber}`);
            
            // Show success section
            setTimeout(() => {
                this.showSection('successSection');
            }, 500);
        } else {
            this.showNotification('Invalid OTP. Please try again.', 'error');
            this.clearOTPInputs();
        }
    }

    resendOTP() {
        // Generate new OTP
        this.generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
        console.log('New OTP:', this.generatedOTP);
        
        this.showNotification(`New OTP sent! (Demo OTP: ${this.generatedOTP})`, 'success');
        
        // Reset timer
        this.timeLeft = 60;
        this.startTimer();
        
        // Clear inputs
        this.clearOTPInputs();
        
        // Disable resend button
        document.getElementById('resendBtn').disabled = true;
    }

    changeNumber() {
        this.stopTimer();
        this.clearOTPInputs();
        document.getElementById('phoneNumber').value = '';
        this.showSection('phoneSection');
    }

    continueToDashboard() {
        // Redirect to main dashboard
        window.location.href = 'index.html';
    }

    startTimer() {
        const timerElement = document.getElementById('timer');
        const resendBtn = document.getElementById('resendBtn');
        
        resendBtn.disabled = true;
        timerElement.classList.remove('expired');
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            timerElement.textContent = this.timeLeft;
            
            if (this.timeLeft <= 10) {
                timerElement.classList.add('expired');
            }
            
            if (this.timeLeft <= 0) {
                this.stopTimer();
                resendBtn.disabled = false;
                timerElement.textContent = '0';
                this.showNotification('OTP expired. Please request a new one.', 'warning');
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    clearOTPInputs() {
        const inputs = document.querySelectorAll('.otp-input');
        inputs.forEach(input => {
            input.value = '';
            input.classList.remove('filled');
        });
        inputs[0].focus();
    }

    showSection(sectionId) {
        const sections = ['phoneSection', 'otpSection', 'successSection'];
        sections.forEach(id => {
            const section = document.getElementById(id);
            if (id === sectionId) {
                section.classList.remove('hidden');
            } else {
                section.classList.add('hidden');
            }
        });
    }

    showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#ff9800'};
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
        
        // Remove after 3 seconds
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