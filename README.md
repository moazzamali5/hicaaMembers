# HICAA Members Registration System

A modern, professional member registration system for HICAA with comprehensive admin dashboard functionality.

## Features

### 🎯 Core Functionality
- **Member Registration Form**: Complete form with all required fields from the original design
- **Admin Dashboard**: Comprehensive member management with filtering and search
- **Security Checks**: Prevents duplicate registrations (card number and contact)
- **Data Export**: CSV export functionality for member data

### 🎨 Design & UX
- **Modern UI**: Clean, professional design with cozy elements
- **Responsive**: Works perfectly on desktop, tablet, and mobile
- **HICAA Branding**: Custom color scheme and branding elements
- **Smooth Animations**: Subtle animations and transitions

### 🔧 Technical Features
- **Next.js 14**: Latest React framework with App Router
- **TypeScript**: Full type safety throughout the application
- **Firebase Realtime Database**: Cloud-based real-time database
- **Form Validation**: Comprehensive validation with Zod
- **Real-time Search**: Instant filtering and search functionality

## Form Fields

The registration form includes all fields from the original design:

### Basic Information
- Card No. (required, unique)
- Name (required)
- Contact (required, unique)
- Type (Discount/Premium/VIP)
- Level (HICAA/Gold/Platinum)
- Discount (numeric value)

### Personal Details
- Birthday
- Gender
- Lunar Birthday
- Mobile Number (手机号码)
- Address
- Email

### Business Information
- Issued Store (default: "iCom Square, Kuching")
- Salesperson
- Per-use Card
- Allow Credit (checkbox)
- Expiry Date
- Remark

### Security Features
- Password management section
- Profile image upload placeholder
- Duplicate prevention for card numbers and contacts

## Admin Dashboard Features

### 📊 Statistics
- Total member count
- Monthly registrations
- Filtered results count

### 🔍 Search & Filter
- Search by name, contact, or card number
- Date range filtering
- Real-time results
- Clear filters functionality

### 📋 Member Management
- Comprehensive member table
- Sortable columns
- Member details display
- Registration date tracking

### 📤 Export
- CSV export functionality
- Filtered data export
- Timestamped file names

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd hicaaMembers
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Firebase Setup

The application uses Firebase Realtime Database. The configuration is already set up in `lib/firebase.ts`. The database structure includes:

- Members collection with all required fields
- Automatic indexing for performance
- Real-time synchronization across devices
- Built-in security rules for data protection

## Project Structure

```
hicaaMembers/
├── app/
│   ├── api/members/          # API routes for member management
│   ├── admin/                # Admin dashboard page
│   ├── register/             # Member registration page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page
├── lib/
│   ├── firebase.ts           # Firebase configuration
│   ├── database.ts           # Firebase database operations
│   ├── types.ts              # TypeScript type definitions
│   └── validation.ts         # Form validation schemas
├── firebase-rules.json       # Firebase security rules
├── package.json
├── tailwind.config.js        # Tailwind CSS configuration
└── tsconfig.json
```

## API Endpoints

### POST /api/members
Register a new member
- **Body**: Member form data
- **Response**: Success/error message
- **Validation**: Prevents duplicate card numbers and contacts

### GET /api/members
Retrieve members with optional filtering
- **Query Parameters**:
  - `dateFrom`: Filter from date
  - `dateTo`: Filter to date
  - `search`: Search term
  - `searchType`: Search type (name/contact/card_no)

## Security Features

1. **Duplicate Prevention**: 
   - Card numbers must be unique
   - Contact numbers must be unique
   - Server-side validation

2. **Input Validation**:
   - Comprehensive form validation with Zod
   - Type safety with TypeScript
   - SQL injection prevention with prepared statements

3. **Data Integrity**:
   - Database constraints
   - Proper error handling
   - Input sanitization

## Customization

### Colors and Branding
Edit `tailwind.config.js` to customize the HICAA color scheme:

```javascript
colors: {
  hicaa: {
    primary: '#FF6B6B',    // Main brand color
    secondary: '#4ECDC4',  // Secondary color
    accent: '#45B7D1',     // Accent color
    dark: '#2C3E50',       // Dark text
    light: '#F8F9FA',      // Light background
  }
}
```

### Form Fields
Add or modify form fields in:
- `lib/validation.ts` - Validation schema
- `lib/types.ts` - TypeScript types
- `app/register/page.tsx` - Form UI
- `lib/database.ts` - Database schema

## Technical Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for modern styling
- **Firebase Realtime Database** for cloud data storage
- **React Hook Form** with Zod validation
- **Lucide React** for professional icons

## Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables
For production deployment, consider adding:
- Database connection strings
- API keys
- Environment-specific configurations

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for HICAA member registration system.

## Support

For support or questions, please contact the development team.

---

**HICAA Members Registration System** - Professional, Modern, Secure
