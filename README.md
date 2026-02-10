# Waste Management Tracker - React App

A beautiful and modern waste management tracking application built with React.js and Vite.

## Features

- 📊 **Dashboard** - Track waste statistics with beautiful animated cards
- 📝 **Waste Entry Form** - Add waste records with type, weight, location, and notes
- 📋 **Records Management** - View, delete, and manage waste records
- 🛡️ **3-Day Guarantee** - Service guarantee with cleanup request system
- 📱 **OTP Verification** - Secure phone number verification system
- ✅ **Confirmation Page** - Beautiful service confirmation with timeline
- 🎨 **Modern UI** - Gradient backgrounds, animations, and responsive design
- 💾 **Local Storage** - Data persistence across sessions

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **CSS3** - Modern styling with animations
- **Font Awesome** - Beautiful icons
- **Local Storage** - Data persistence

## Project Structure

```
src/
├── components/
│   ├── Header.jsx/css          # App header with logo
│   ├── StatsGrid.jsx/css       # Waste statistics cards
│   ├── WasteForm.jsx/css       # Add waste entry form
│   ├── RecordsList.jsx/css     # Display waste records
│   ├── GuaranteeSection.jsx/css # 3-day guarantee section
│   ├── CleanupModal.jsx/css    # Service request modal
│   ├── Notification.jsx/css    # Toast notifications
│   └── Particles.jsx           # Animated background
├── pages/
│   ├── Dashboard.jsx/css       # Main dashboard page
│   ├── OTPVerification.jsx/css # Phone verification page
│   └── Confirmation.jsx/css    # Service confirmation page
├── App.jsx                     # Main app component
├── main.jsx                    # App entry point
└── index.css                   # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd waste-management-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Overview

### Dashboard
- Real-time waste statistics
- Add new waste entries
- View and manage records
- Request cleanup services

### OTP Verification
- Phone number input with country codes
- 6-digit OTP verification
- Auto-focus and paste support
- Resend functionality with timer

### Service Confirmation
- Animated success feedback
- Service details display
- Timeline of next steps
- Download confirmation
- Track service status

## Customization

### Styling
- Modify CSS files in each component folder
- Global styles in `src/index.css`
- Color scheme can be changed in CSS variables

### Features
- Add new waste types in `WasteForm.jsx`
- Modify statistics in `StatsGrid.jsx`
- Customize timeline in `Confirmation.jsx`

## Deployment

### Build for Production
```bash
npm run build
```

The `dist` folder will contain the production build ready for deployment.

### Deploy to Vercel/Netlify
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@wastetracker.com or create an issue in the repository.