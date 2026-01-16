# Salary Calculator

A modern, responsive Next.js application for calculating salaries with precision. This application provides both daily rate and hourly rate calculation methods, along with comprehensive attendance tracking.

## Features

### 🗓️ **Month & Year Selection**
- Choose any month and year for salary calculation
- Automatically calculates total days in the selected month

### 💰 **Flexible Salary Input**
- **Base Salary Mode**: Enter your monthly base salary
- **Hourly Rate Mode**: Enter your hourly rate for precise calculations
- Toggle between calculation methods with a simple checkbox

### ⏰ **Daily Hours Configuration**
- Default daily hours: 8.5 hours (configurable)
- Automatically calculates per-hour and per-day rates

### 📊 **Attendance Tracking**
- **Present Days**: Full working days
- **Half Days**: Partial working days (counted as 0.5)
- **Absent Days**: Days not worked
- Real-time calculation of working days

### 🧮 **Smart Calculations**
- **Per Day Salary**: Base salary ÷ total days in month
- **Per Hour Salary**: Per day salary ÷ daily hours
- **Deductions**: Calculated based on absent and half days
- **Final Salary**: Base salary minus deductions

### 🎯 **Quick Actions**
- Mark all days as present
- Mark all days as absent
- Reset form to default values

## How to Use

### 1. **Select Month & Year**
   - Choose the month and year for salary calculation
   - The app automatically determines total days in that month

### 2. **Choose Calculation Method**
   - **Base Salary**: Enter your monthly salary and track attendance
   - **Hourly Rate**: Enter your hourly rate for precise time-based calculations

### 3. **Set Daily Hours**
   - Default is 8.5 hours per day
   - Adjust based on your work schedule

### 4. **Enter Attendance**
   - **Present Days**: Full working days
   - **Half Days**: Partial working days (counted as 0.5)
   - **Absent Days**: Days not worked

### 5. **View Results**
   - **Summary**: Total days, working days, absent days
   - **Salary Breakdown**: Per day, per hour, deductions, final salary
   - **Quick Actions**: Mark all present/absent

## Calculation Examples

### Base Salary Mode
- Monthly Salary: $5,000
- Month: January (31 days)
- Present Days: 25
- Half Days: 2
- Absent Days: 4

**Calculations:**
- Per Day: $5,000 ÷ 31 = $161.29
- Working Days: 25 + (2 × 0.5) = 26 days
- Deductions: (4 + 2 × 0.5) × $161.29 = $806.45
- Final Salary: $5,000 - $806.45 = $4,193.55

### Hourly Rate Mode
- Hourly Rate: $25
- Daily Hours: 8.5
- Working Days: 26

**Calculations:**
- Per Day: $25 × 8.5 = $212.50
- Final Salary: $212.50 × 26 = $5,525.00

## Technology Stack

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd salary-calculator

# Install dependencies
npm install

# Run development server
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main salary calculator component
├── components/               # Reusable components (if any)
└── types/                   # TypeScript type definitions
```

## Features in Detail

### Responsive Design
- Mobile-first approach
- Grid layout that adapts to screen size
- Touch-friendly interface

### Real-time Updates
- Instant calculations as you type
- Live preview of salary breakdown
- Automatic recalculation on any input change

### User Experience
- Clean, modern interface
- Intuitive form controls
- Clear visual feedback
- Helpful tooltips and descriptions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you encounter any issues or have questions, please open an issue in the repository.

---

**Built with ❤️ using Next.js and Tailwind CSS**
