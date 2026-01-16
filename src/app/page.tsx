'use client';

import { useState, useEffect } from 'react';
import { 
  Calculator, 
  Calendar, 
  Clock, 
  DollarSign, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  XCircle,
  Info
} from 'lucide-react';

interface SalaryData {
  monthlySalary: number;
  workingDaysPerWeek: number;
  hoursPerDay: number;
  holidaysInMonth: number;
  absentFullDays: number;
  absentHalfDays: number;
  additionalAbsentHours: number;
  trackedHours: number;
  trackedTimeString: string;
  pfEnabled: boolean;
  vpfEnabled: boolean;
  vpfPercentage: number;
  professionalTax: number;
  esiEnabled: boolean;
  esiPercentage: number;
  incomeTax: number;
  basicSalaryPercentage: number;
  hraPercentage: number;
  conveyanceAllowance: number;
  cityCompensatoryAllowance: number;
  workingAllowance: number;
  specialAllowance: number;
  medicalAllowance: number;
  ltaAllowance: number;
  tdsEnabled: boolean;
  tdsPercentage: number;
  loanRecovery: number;
  advanceRecovery: number;
  otherDeductions: number;
  lateArrivals: number;
  earlyDepartures: number;
  halfDayPenalty: number;
  performanceBonus: number;
  overtimeHours: number;
  overtimeRate: number;
}

interface SalaryCalculation {
  totalWorkingDays: number;
  totalWorkingHours: number;
  perDaySalary: number;
  perHourSalary: number;
  presentDays: number;
  presentHours: number;
  absentDays: number;
  absentHours: number;
  trackedHours: number;
  requiredHours: number;
  hoursDifference: number;
  totalAbsentDeduction: number;
  pfDeduction: number;
  vpfDeduction: number;
  professionalTaxDeduction: number;
  esiDeduction: number;
  incomeTaxDeduction: number;
  totalDeductions: number;
  finalSalary: number;
  basicSalary: number;
  pfPercentage: number;
}

export default function CorporateSalaryCalculator() {
  const [salaryData, setSalaryData] = useState<SalaryData>({
    monthlySalary: 0,
    workingDaysPerWeek: 5,
    hoursPerDay: 8.5,
    holidaysInMonth: 0,
    absentFullDays: 0,
    absentHalfDays: 0,
    additionalAbsentHours: 0,
    trackedHours: 0,
    trackedTimeString: '',
    pfEnabled: true,
    vpfEnabled: false,
    vpfPercentage: 0,
    professionalTax: 0,
    esiEnabled: false,
    esiPercentage: 1.75,
    incomeTax: 0,
    basicSalaryPercentage: 0.4,
    hraPercentage: 0.2,
    conveyanceAllowance: 1600,
    cityCompensatoryAllowance: 0,
    workingAllowance: 0,
    specialAllowance: 0,
    medicalAllowance: 1250,
    ltaAllowance: 0,
    tdsEnabled: false,
    tdsPercentage: 0.1,
    loanRecovery: 0,
    advanceRecovery: 0,
    otherDeductions: 0,
    lateArrivals: 0,
    earlyDepartures: 0,
    halfDayPenalty: 0,
    performanceBonus: 0,
    overtimeHours: 0,
    overtimeRate: 0,
  });

  const [calculation, setCalculation] = useState<SalaryCalculation>({
    totalWorkingDays: 0,
    totalWorkingHours: 0,
    perDaySalary: 0,
    perHourSalary: 0,
    presentDays: 0,
    presentHours: 0,
    absentDays: 0,
    absentHours: 0,
    trackedHours: 0,
    requiredHours: 0,
    hoursDifference: 0,
    totalAbsentDeduction: 0,
    pfDeduction: 0,
    vpfDeduction: 0,
    professionalTaxDeduction: 0,
    esiDeduction: 0,
    incomeTaxDeduction: 0,
    totalDeductions: 0,
    finalSalary: 0,
    basicSalary: 0,
    pfPercentage: 8,
  });

  const [currentMonth, setCurrentMonth] = useState(() => {
    // Get current date from Windows system
    const now = new Date();
    // Set to first day of current month for consistent display
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [errors, setErrors] = useState<string[]>([]);

  // Get current month details
  const getCurrentMonthInfo = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month, daysInMonth);
    
    return { year, month, daysInMonth, firstDay, lastDay };
  };

  // Calculate working days in month (excluding weekends)
  const calculateWorkingDaysInMonth = () => {
    const { year, month, daysInMonth } = getCurrentMonthInfo();
    let workingDays = 0;
    
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(year, month, day);
      const dayOfWeek = currentDate.getDay();
      
      // 0 = Sunday, 6 = Saturday
      if (salaryData.workingDaysPerWeek === 5) {
        // Monday to Friday
        if (dayOfWeek >= 1 && dayOfWeek <= 5) {
          workingDays++;
        }
      } else if (salaryData.workingDaysPerWeek === 6) {
        // Monday to Saturday
        if (dayOfWeek >= 1 && dayOfWeek <= 6) {
          workingDays++;
        }
      } else {
        // All days
        workingDays++;
      }
    }
    
    return workingDays;
  };

  // Calculate salary
  const calculateSalary = () => {
    const newErrors: string[] = [];
    
    // Validations
    if (salaryData.monthlySalary <= 0) {
      newErrors.push('Monthly salary must be greater than 0');
      setErrors(newErrors);
      return; // Don't calculate if no salary
    }
    
    if (salaryData.absentFullDays < 0) {
      newErrors.push('Absent full days cannot be negative');
    }
    
    if (salaryData.absentHalfDays < 0) {
      newErrors.push('Absent half days cannot be negative');
    }
    
    if (salaryData.additionalAbsentHours < 0) {
      newErrors.push('Additional absent hours cannot be negative');
    }
    
    if (salaryData.holidaysInMonth < 0) {
      newErrors.push('Holidays cannot be negative');
    }
    
    setErrors(newErrors);
    
    if (newErrors.length > 0) {
      return;
    }

    const totalWorkingDays = calculateWorkingDaysInMonth();
    const effectiveWorkingDays = totalWorkingDays - salaryData.holidaysInMonth;
    const totalWorkingHours = effectiveWorkingDays * salaryData.hoursPerDay;
    
    // Calculate per-day and per-hour salary
    const perDaySalary = salaryData.monthlySalary / effectiveWorkingDays;
    const perHourSalary = perDaySalary / salaryData.hoursPerDay;
    
    // Calculate present and absent
    const presentDays = effectiveWorkingDays - salaryData.absentFullDays - (salaryData.absentHalfDays * 0.5);
    const presentHours = presentDays * salaryData.hoursPerDay;
    
    const absentDays = salaryData.absentFullDays + (salaryData.absentHalfDays * 0.5);
    const absentHours = (salaryData.absentFullDays * salaryData.hoursPerDay) + 
                       (salaryData.absentHalfDays * salaryData.hoursPerDay * 0.5) + 
                       salaryData.additionalAbsentHours;
    
    // Calculate deductions
    // Calculate tracked hours vs required hours
    const requiredHours = effectiveWorkingDays * salaryData.hoursPerDay;
    const trackedHours = salaryData.trackedHours;
    const hoursDifference = trackedHours - requiredHours;
    
    console.log('Hours calculation:', {
      effectiveWorkingDays,
      hoursPerDay: salaryData.hoursPerDay,
      requiredHours,
      trackedHours,
      hoursDifference
    });
    
    const totalAbsentDeduction = absentDays * perDaySalary + (salaryData.additionalAbsentHours * perHourSalary);
    
    // PF calculation (8% of Basic Salary, Basic = 40% of Monthly Salary) - Optional
    const basicSalary = salaryData.monthlySalary * 0.4;
    const pfDeduction = salaryData.pfEnabled ? basicSalary * 0.08 : 0;
    
    // VPF calculation (Voluntary Provident Fund - user defined percentage of Basic) - Optional
    const vpfDeduction = salaryData.vpfEnabled ? basicSalary * (salaryData.vpfPercentage / 100) : 0;
    
    // Professional Tax (fixed amount per month)
    const professionalTaxDeduction = salaryData.professionalTax;
    
    // ESI calculation (1.75% of Gross Salary) - Optional
    const esiDeduction = salaryData.esiEnabled ? salaryData.monthlySalary * (salaryData.esiPercentage / 100) : 0;
    
    // Income Tax (user defined amount)
    const incomeTaxDeduction = salaryData.incomeTax;
    
    const totalDeductions = totalAbsentDeduction + pfDeduction + vpfDeduction + 
                           professionalTaxDeduction + esiDeduction + incomeTaxDeduction;
    const finalSalary = salaryData.monthlySalary - totalDeductions;
    
    setCalculation({
      totalWorkingDays: effectiveWorkingDays,
      totalWorkingHours,
      perDaySalary,
      perHourSalary,
      presentDays,
      presentHours,
      absentDays,
      absentHours,
      trackedHours,
      requiredHours,
      hoursDifference,
      totalAbsentDeduction,
      pfDeduction,
      vpfDeduction,
      professionalTaxDeduction,
      esiDeduction,
      incomeTaxDeduction,
      totalDeductions,
      finalSalary,
      basicSalary,
      pfPercentage: 8,
    });
  };

  // Convert time string (HH:MM:SS) to decimal hours
  const convertTimeStringToHours = (timeString: string): number => {
    if (!timeString || timeString.trim() === '') return 0;
    
    console.log('Converting time string:', timeString);
    
    const parts = timeString.split(':');
    console.log('Split parts:', parts);
    
    if (parts.length !== 3) {
      console.log('Invalid format, expected 3 parts, got:', parts.length);
      return 0;
    }
    
    const hours = parseInt(parts[0]) || 0;
    const minutes = parseInt(parts[1]) || 0;
    const seconds = parseInt(parts[2]) || 0;
    
    console.log('Parsed values:', { hours, minutes, seconds });
    
    const totalHours = hours + (minutes / 60) + (seconds / 3600);
    console.log('Total hours calculated:', totalHours);
    
    return totalHours;
  };

  // Handle input changes
  const handleInputChange = (field: keyof SalaryData, value: number) => {
    setSalaryData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle tracked time string changes
  const handleTrackedTimeChange = (timeString: string) => {
    const hours = convertTimeStringToHours(timeString);
    console.log('Tracked time changed:', timeString, 'Converted to hours:', hours);
    
    setSalaryData(prev => ({
      ...prev,
      trackedTimeString: timeString,
      trackedHours: hours
    }));
    
    // Force immediate calculation update
    setTimeout(() => {
      calculateSalary();
    }, 50);
  };

  // Reset form
  const resetForm = () => {
    console.log('Reset button clicked - resetting form');
    
    // Reset all states
    setSalaryData({
      monthlySalary: 0,
      workingDaysPerWeek: 5,
      hoursPerDay: 8.5,
      holidaysInMonth: 0,
      absentFullDays: 0,
      absentHalfDays: 0,
      additionalAbsentHours: 0,
      trackedHours: 0,
      trackedTimeString: '',
      pfEnabled: true,
      vpfEnabled: false,
      vpfPercentage: 0,
      professionalTax: 0,
      esiEnabled: false,
      esiPercentage: 1.75,
      incomeTax: 0,
      basicSalaryPercentage: 0.4,
      hraPercentage: 0.2,
      conveyanceAllowance: 1600,
      cityCompensatoryAllowance: 0,
      workingAllowance: 0,
      specialAllowance: 0,
      medicalAllowance: 1250,
      ltaAllowance: 0,
      tdsEnabled: false,
      tdsPercentage: 0.1,
      loanRecovery: 0,
      advanceRecovery: 0,
      otherDeductions: 0,
      lateArrivals: 0,
      earlyDepartures: 0,
      halfDayPenalty: 0,
      performanceBonus: 0,
      overtimeHours: 0,
      overtimeRate: 0,
    });
    
    setCurrentMonth(() => {
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth(), 1);
    });
    
    setErrors([]);
    
    // Force calculation update
    setTimeout(() => {
      calculateSalary();
    }, 100);
    
    console.log('Form reset completed');
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  };

  // Calculate on data change
  useEffect(() => {
    calculateSalary();
  }, [salaryData, currentMonth]);

  // Get month name
  const getMonthName = () => {
    return currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });
  };

  // Get month options for dropdown
  const getMonthOptions = () => {
    const months = [];
    const currentYear = new Date().getFullYear();
    
    for (let year = currentYear - 2; year <= currentYear + 2; year++) {
      for (let month = 0; month < 12; month++) {
        const date = new Date(year, month, 1);
        months.push({
          value: date.toISOString(),
          label: date.toLocaleString('default', { month: 'long', year: 'numeric' })
        });
      }
    }
    
    return months;
  };

  // Handle month change
  const handleMonthChange = (isoString: string) => {
    setCurrentMonth(new Date(isoString));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
            <Calculator className="text-blue-600" />
            Corporate Salary Calculator
          </h1>
          <p className="text-black text-lg">Professional salary calculation with PF deductions and holiday management</p>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <Calendar className="text-blue-600" />
            Salary & Attendance Details
          </h2>

          {/* Errors Display */}
          {errors.length > 0 && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <span className="font-semibold text-red-800">Please fix the following errors:</span>
              </div>
              <ul className="list-disc list-inside text-red-700 space-y-1">
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Calendar Selection */}
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-blue-50">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Calendar className="text-blue-600" />
              Select Month & Year
            </h3>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Month & Year
                </label>
                <select
                  value={currentMonth.toISOString()}
                  onChange={(e) => handleMonthChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                >
                  {getMonthOptions().map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
                              <div className="flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {calculateWorkingDaysInMonth()}
                    </div>
                    <div className="text-sm text-black">Working Days</div>
                    <div className="text-xs text-black">
                      {getCurrentMonthInfo().daysInMonth} total days
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {(calculateWorkingDaysInMonth() * salaryData.hoursPerDay).toFixed(1)}
                    </div>
                    <div className="text-sm text-black">Working Hours</div>
                    <div className="text-xs text-black">
                      {salaryData.hoursPerDay} hrs/day
                    </div>
                  </div>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Monthly Salary */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monthly Salary (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400 font-medium">₹</span>
                <input
                  type="number"
                  value={salaryData.monthlySalary || ''}
                  onChange={(e) => handleInputChange('monthlySalary', parseFloat(e.target.value) || 0)}
                  placeholder="Enter monthly salary"
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
              </div>
            </div>

            {/* Working Days Per Week */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Working Days per Week
              </label>
              <select
                value={salaryData.workingDaysPerWeek}
                onChange={(e) => handleInputChange('workingDaysPerWeek', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
              >
                <option value={5}>5 Days (Mon-Fri)</option>
                <option value={6}>6 Days (Mon-Sat)</option>
                <option value={7}>7 Days (All Days)</option>
              </select>
            </div>

            {/* Hours Per Day */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hours per Working Day
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  type="number"
                  step="0.1"
                  value={salaryData.hoursPerDay}
                  onChange={(e) => handleInputChange('hoursPerDay', parseFloat(e.target.value) || 0)}
                  placeholder="8.5"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
              </div>
            </div>

            {/* Holidays in Month */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Holidays in Month
              </label>
              <input
                type="number"
                value={salaryData.holidaysInMonth}
                onChange={(e) => handleInputChange('holidaysInMonth', parseInt(e.target.value) || 0)}
                placeholder="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
              />
              <p className="text-xs text-black mt-1">Salary not cut for holidays</p>
            </div>

            {/* Absent Full Days */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Absent Full Days
              </label>
              <input
                type="number"
                value={salaryData.absentFullDays}
                onChange={(e) => handleInputChange('absentFullDays', parseInt(e.target.value) || 0)}
                placeholder="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
              />
            </div>

            {/* Absent Half Days */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Absent Half Days
              </label>
              <input
                type="number"
                value={salaryData.absentHalfDays}
                onChange={(e) => handleInputChange('absentHalfDays', parseInt(e.target.value) || 0)}
                placeholder="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
              />
              <p className="text-xs text-black mt-1">0.5 day = {salaryData.hoursPerDay / 2} hrs</p>
            </div>

                                        {/* Additional Absent Hours */}
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   Additional Absent Hours
                 </label>
                 <div className="relative">
                   <Clock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                   <input
                     type="number"
                     step="0.1"
                     value={salaryData.additionalAbsentHours}
                     onChange={(e) => handleInputChange('additionalAbsentHours', parseFloat(e.target.value) || 0)}
                     placeholder="0"
                     className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                   />
                 </div>
                 <p className="text-xs text-black mt-1">Late logins, early outs</p>
               </div>

               {/* Tracked Hours */}
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   Tracked Hours This Month (HH:MM:SS)
                 </label>
                 <div className="relative">
                   <Clock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                   <input
                     type="text"
                     value={salaryData.trackedTimeString}
                     onChange={(e) => handleTrackedTimeChange(e.target.value)}
                     placeholder="147:18:29"
                     className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white font-mono"
                   />
                 </div>
                 <p className="text-xs text-black mt-1">Format: Hours:Minutes:Seconds (e.g., 147:18:29)</p>
                 <p className="text-xs text-blue-600 mt-1">Converted to: {salaryData.trackedHours.toFixed(2)} hours</p>
                 <button 
                   onClick={() => {
                     const testHours = convertTimeStringToHours('148:18:29');
                     console.log('Test conversion 148:18:29 ->', testHours);
                   }}
                   className="mt-2 px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                 >
                   Test 148:18:29
                 </button>
               </div>
             </div>

           {/* Additional Deductions Section */}
           <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-yellow-50">
             <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
               <DollarSign className="text-yellow-600" />
               Additional Deductions
             </h3>
             
             {/* Toggle Switches */}
             <div className="mb-4 p-3 bg-white rounded-lg border border-gray-200">
               <h4 className="text-sm font-medium text-gray-700 mb-3">Enable/Disable Deductions:</h4>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 {/* PF Toggle */}
                 <div className="flex items-center gap-3">
                   <input
                     type="checkbox"
                     id="pfEnabled"
                     checked={salaryData.pfEnabled}
                     onChange={(e) => handleInputChange('pfEnabled', e.target.checked ? 1 : 0)}
                     className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                   />
                   <label htmlFor="pfEnabled" className="text-sm font-medium text-gray-700">
                     PF (8% of Basic)
                   </label>
                 </div>
                 
                 {/* VPF Toggle */}
                 <div className="flex items-center gap-3">
                   <input
                     type="checkbox"
                     id="vpfEnabled"
                     checked={salaryData.vpfEnabled}
                     onChange={(e) => handleInputChange('vpfEnabled', e.target.checked ? 1 : 0)}
                     className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                   />
                   <label htmlFor="vpfEnabled" className="text-sm font-medium text-gray-700">
                     VPF (Voluntary PF)
                   </label>
                 </div>
                 
                 {/* ESI Toggle */}
                 <div className="flex items-center gap-3">
                   <input
                     type="checkbox"
                     id="esiEnabled"
                     checked={salaryData.esiEnabled}
                     onChange={(e) => handleInputChange('esiEnabled', e.target.checked ? 1 : 0)}
                     className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                   />
                   <label htmlFor="esiEnabled" className="text-sm font-medium text-gray-700">
                     ESI (1.75% of Gross)
                   </label>
                 </div>
               </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {/* VPF */}
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   VPF Percentage (%)
                 </label>
                 <input
                   type="number"
                   step="0.1"
                   value={salaryData.vpfPercentage}
                   onChange={(e) => handleInputChange('vpfPercentage', parseFloat(e.target.value) || 0)}
                   placeholder="0"
                   disabled={!salaryData.vpfEnabled}
                   className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black ${
                     salaryData.vpfEnabled ? 'bg-white' : 'bg-gray-100 cursor-not-allowed'
                   }`}
                 />
                 <p className="text-xs text-black mt-1">% of Basic Salary</p>
               </div>

               {/* Professional Tax */}
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   Professional Tax (₹)
                 </label>
                 <input
                   type="number"
                   value={salaryData.professionalTax}
                   onChange={(e) => handleInputChange('professionalTax', parseFloat(e.target.value) || 0)}
                   placeholder="0"
                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                 />
                 <p className="text-xs text-black mt-1">Fixed monthly amount</p>
               </div>

               {/* ESI */}
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   ESI Percentage (%)
                 </label>
                 <input
                   type="number"
                   step="0.1"
                   value={salaryData.esiPercentage}
                   onChange={(e) => handleInputChange('esiPercentage', parseFloat(e.target.value) || 0)}
                   placeholder="1.75"
                   disabled={!salaryData.esiEnabled}
                   className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black ${
                     salaryData.esiEnabled ? 'bg-white' : 'bg-gray-100 cursor-not-allowed'
                   }`}
                 />
                 <p className="text-xs text-black mt-1">% of Gross Salary</p>
               </div>

               {/* Income Tax */}
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   Income Tax (₹)
                 </label>
                 <input
                   type="number"
                   value={salaryData.incomeTax}
                   onChange={(e) => handleInputChange('incomeTax', parseFloat(e.target.value) || 0)}
                   placeholder="0"
                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                 />
                 <p className="text-xs text-black mt-1">Monthly tax amount</p>
               </div>
             </div>
           </div>

          {/* PF Breakdown Section - Only shown when PF is enabled */}
          {salaryData.pfEnabled && (
            <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-blue-50">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <DollarSign className="text-blue-600" />
                Provident Fund (PF) Breakdown
              </h3>
              
              <div className="mb-4 p-3 bg-white rounded-lg border border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-3">PF Contribution Details:</h4>
                <p className="text-xs text-gray-600 mb-2">
                  <strong>Note:</strong> PF is mandatory for organizations with 20+ employees. Basic salary is capped at ₹15,000 for PF calculations.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Employee Contribution */}
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <h4 className="text-lg font-semibold text-blue-800 mb-3 flex items-center gap-2">
                    <span>👤</span>
                    Employee Contribution
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">Basic Salary:</span>
                      <span className="text-sm font-semibold text-gray-800">
                        {formatCurrency(salaryData.monthlySalary * salaryData.basicSalaryPercentage)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">PF Rate:</span>
                      <span className="text-sm font-semibold text-gray-800">8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">Employee PF:</span>
                      <span className="text-sm font-semibold text-blue-600">
                        {formatCurrency((salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.08)}
                      </span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between font-semibold">
                        <span className="text-sm">Total Employee Contribution:</span>
                        <span className="text-sm text-blue-600">
                          {formatCurrency((salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.08)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Employer Contribution */}
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <h4 className="text-lg font-semibold text-green-800 mb-3 flex items-center gap-2">
                    <span>🏢</span>
                    Employer Contribution
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">Basic Salary (Capped):</span>
                      <span className="text-sm font-semibold text-gray-800">
                        {formatCurrency(Math.min(salaryData.monthlySalary * salaryData.basicSalaryPercentage, 15000))}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">EPF (3.67%):</span>
                      <span className="text-sm font-semibold text-gray-600">
                        {formatCurrency((salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.0367)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">EPS (8.33%):</span>
                      <span className="text-sm font-semibold text-gray-600">
                        {formatCurrency(Math.min(salaryData.monthlySalary * salaryData.basicSalaryPercentage, 15000) * 0.0833)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">EDLI (0.5%):</span>
                      <span className="text-sm font-semibold text-gray-600">
                        {formatCurrency((salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.005)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-gray-700">Admin Charges (0.5%):</span>
                      <span className="text-sm font-semibold text-gray-600">
                        {formatCurrency((salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.005)}
                      </span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between font-semibold">
                        <span className="text-sm">Total Employer Contribution:</span>
                        <span className="text-sm text-green-600">
                          {formatCurrency(
                            (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.0367 +
                            Math.min(salaryData.monthlySalary * salaryData.basicSalaryPercentage, 15000) * 0.0833 +
                            (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.005 +
                            (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.005
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total PF Summary */}
              <div className="mt-4 p-4 bg-gradient-to-r from-blue-100 to-green-100 rounded-lg border border-blue-200">
                <h4 className="text-lg font-semibold text-gray-800 mb-3 text-center">Total PF Contribution Summary</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-sm font-medium text-gray-700">Employee PF</div>
                    <div className="text-lg font-bold text-blue-600">
                      {formatCurrency((salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.08)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">Employer PF</div>
                    <div className="text-lg font-bold text-green-600">
                      {formatCurrency(
                        (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.0367 +
                        Math.min(salaryData.monthlySalary * salaryData.basicSalaryPercentage, 15000) * 0.0833 +
                        (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.005 +
                        (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.005
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">Total PF</div>
                    <div className="text-xl font-bold text-purple-600">
                      {formatCurrency(
                        (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.08 +
                        (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.0367 +
                        Math.min(salaryData.monthlySalary * salaryData.basicSalaryPercentage, 15000) * 0.0833 +
                        (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.005 +
                        (salaryData.monthlySalary * salaryData.basicSalaryPercentage) * 0.005
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-center text-xs text-gray-600">
                  <p><strong>Note:</strong> Total PF contribution = Employee (8%) + Employer (12% + Admin charges)</p>
                  <p>This amount is invested and earns interest as per EPFO rates</p>
                </div>
              </div>
            </div>
          )}

          {/* PF Disabled Notice - Only shown when PF is disabled */}
          {!salaryData.pfEnabled && (
            <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <DollarSign className="text-gray-600" />
                Provident Fund (PF) Status
              </h3>
              
              <div className="text-center p-6 bg-white rounded-lg border border-gray-200">
                <div className="text-4xl mb-3">🚫</div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">PF is Currently Disabled</h4>
                <p className="text-gray-600 mb-4">
                  No PF contributions will be calculated. This means:
                </p>
                <ul className="text-left text-gray-600 space-y-1 max-w-md mx-auto">
                  <li>• No employee PF deduction (8% of Basic)</li>
                  <li>• No employer PF contribution (12% + Admin charges)</li>
                  <li>• No PF benefits or interest earnings</li>
                  <li>• May affect long-term retirement planning</li>
                </ul>
                <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-800">
                    <strong>Consider:</strong> Enabling PF provides tax benefits and retirement security. 
                    Check with your HR department about PF eligibility.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Comprehensive Salary Breakdown Section */}
          <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-blue-50">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <DollarSign className="text-blue-600" />
              Salary Structure & Components
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Basic Salary Percentage */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Basic Salary Percentage (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={salaryData.basicSalaryPercentage * 100}
                  onChange={(e) => handleInputChange('basicSalaryPercentage', (parseFloat(e.target.value) || 0) / 100)}
                  placeholder="40"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Standard: 40-50% of CTC</p>
              </div>

              {/* HRA Percentage */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  HRA Percentage (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={salaryData.hraPercentage * 100}
                  onChange={(e) => handleInputChange('hraPercentage', (parseFloat(e.target.value) || 0) / 100)}
                  placeholder="20"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Standard: 20-50% of Basic</p>
              </div>

              {/* Conveyance Allowance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Conveyance Allowance (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.conveyanceAllowance}
                  onChange={(e) => handleInputChange('conveyanceAllowance', parseFloat(e.target.value) || 0)}
                  placeholder="1600"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Standard: ₹1600/month (tax-free)</p>
              </div>

              {/* City Compensatory Allowance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City Compensatory Allowance (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.cityCompensatoryAllowance}
                  onChange={(e) => handleInputChange('cityCompensatoryAllowance', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Metro cities: ₹3000-5000</p>
              </div>

              {/* Working Allowance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Working Allowance (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.workingAllowance}
                  onChange={(e) => handleInputChange('workingAllowance', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Performance-based allowance</p>
              </div>

              {/* Special Allowance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Allowance (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.specialAllowance}
                  onChange={(e) => handleInputChange('specialAllowance', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Flexible component</p>
              </div>

              {/* Medical Allowance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Medical Allowance (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.medicalAllowance}
                  onChange={(e) => handleInputChange('medicalAllowance', parseFloat(e.target.value) || 0)}
                  placeholder="1250"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Standard: ₹1250/month (tax-free)</p>
              </div>

              {/* LTA Allowance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  LTA Allowance (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.ltaAllowance}
                  onChange={(e) => handleInputChange('ltaAllowance', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Leave Travel Allowance</p>
              </div>
            </div>
          </div>

          {/* Advanced Deductions Section */}
          <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-red-50">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <DollarSign className="text-red-600" />
              Advanced Deductions & Recoveries
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* TDS Toggle */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="tdsEnabled"
                  checked={salaryData.tdsEnabled}
                  onChange={(e) => handleInputChange('tdsEnabled', e.target.checked ? 1 : 0)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="tdsEnabled" className="text-sm font-medium text-gray-700">
                  TDS (Tax Deducted at Source)
                </label>
              </div>

              {/* TDS Percentage */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  TDS Percentage (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={salaryData.tdsPercentage}
                  onChange={(e) => handleInputChange('tdsPercentage', parseFloat(e.target.value) || 0)}
                  placeholder="10"
                  disabled={!salaryData.tdsEnabled}
                  className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black ${
                    salaryData.tdsEnabled ? 'bg-white' : 'bg-gray-100 cursor-not-allowed'
                  }`}
                />
                <p className="text-xs text-black mt-1">% of taxable income</p>
              </div>

              {/* Loan Recovery */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loan Recovery (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.loanRecovery}
                  onChange={(e) => handleInputChange('loanRecovery', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Monthly loan repayment</p>
              </div>

              {/* Advance Recovery */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Advance Recovery (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.advanceRecovery}
                  onChange={(e) => handleInputChange('advanceRecovery', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Salary advance recovery</p>
              </div>

              {/* Other Deductions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Other Deductions (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.otherDeductions}
                  onChange={(e) => handleInputChange('otherDeductions', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Miscellaneous deductions</p>
              </div>
            </div>
          </div>

          {/* Attendance & Performance Section */}
          <div className="mt-6 p-4 border border-gray-200 rounded-lg bg-green-50">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Clock className="text-green-600" />
              Attendance & Performance Factors
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Late Arrivals */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Late Arrivals (count)
                </label>
                <input
                  type="number"
                  value={salaryData.lateArrivals}
                  onChange={(e) => handleInputChange('lateArrivals', parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Late arrival penalties</p>
              </div>

              {/* Early Departures */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Early Departures (count)
                </label>
                <input
                  type="number"
                  value={salaryData.earlyDepartures}
                  onChange={(e) => handleInputChange('earlyDepartures', parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Early departure penalties</p>
              </div>

              {/* Half Day Penalty */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Half Day Penalty (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.halfDayPenalty}
                  onChange={(e) => handleInputChange('halfDayPenalty', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Per half day penalty</p>
              </div>

              {/* Performance Bonus */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Performance Bonus (₹)
                </label>
                <input
                  type="number"
                  value={salaryData.performanceBonus}
                  onChange={(e) => handleInputChange('performanceBonus', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Monthly performance bonus</p>
              </div>

              {/* Overtime Hours */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Overtime Hours
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={salaryData.overtimeHours}
                  onChange={(e) => handleInputChange('overtimeHours', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Extra hours worked</p>
              </div>

              {/* Overtime Rate */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Overtime Rate (₹/hr)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={salaryData.overtimeRate}
                  onChange={(e) => handleInputChange('overtimeRate', parseFloat(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black bg-white"
                />
                <p className="text-xs text-black mt-1">Per hour overtime rate</p>
              </div>
            </div>
          </div>

          {/* Reset Button */}
          <div className="mt-6">
            <button
              onClick={resetForm}
              className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 active:bg-red-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
            >
              🔄 Reset Form
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Salary Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <DollarSign className="text-green-600" />
              Salary Breakdown
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-black">Monthly Salary:</span>
                <span className="font-semibold text-black">
                  {salaryData.monthlySalary > 0 ? formatCurrency(salaryData.monthlySalary) : 'Enter salary'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-black">Per Day Salary:</span>
                <span className="font-semibold text-black">{formatCurrency(calculation.perDaySalary)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black">Per Hour Salary:</span>
                <span className="font-semibold text-black">{formatCurrency(calculation.perHourSalary)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black">Basic Salary (40%):</span>
                <span className="font-semibold text-black">{formatCurrency(calculation.basicSalary)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-800">Final Net Salary:</span>
                  <span className="text-2xl font-bold text-green-600">
                    {formatCurrency(calculation.finalSalary)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Working Days & Hours Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="text-blue-600" />
              Working Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-black">Month:</span>
                <span className="font-semibold text-black">{getMonthName()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black">Total Working Days:</span>
                <span className="font-semibold text-black">{calculation.totalWorkingDays} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black">Total Working Hours:</span>
                <span className="font-semibold text-black">{calculation.totalWorkingHours.toFixed(1)} hrs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black">Work Week:</span>
                <span className="font-semibold text-black">{salaryData.workingDaysPerWeek} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black">Daily Hours:</span>
                <span className="font-semibold text-black">{salaryData.hoursPerDay} hrs</span>
              </div>
            </div>
          </div>
        </div>

                  {/* Tracked Hours Analysis */}
          <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Clock className="text-purple-600" />
              Tracked Hours Analysis
            </h3>
            
            {/* Debug Info */}
            <div className="mb-4 p-3 bg-gray-100 rounded-lg text-xs font-mono">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <div>Working Days: {calculation.totalWorkingDays}</div>
                <div>Hours/Day: {salaryData.hoursPerDay}</div>
                <div>Required: {calculation.requiredHours?.toFixed(1)}</div>
                <div>Tracked: {calculation.trackedHours?.toFixed(1)}</div>
              </div>
            </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="h-6 w-6 text-purple-600" />
                <span className="text-lg font-semibold text-purple-800">Tracked Hours</span>
              </div>
              <div className="text-2xl font-bold text-purple-600">{calculation.trackedHours.toFixed(1)}</div>
              <div className="text-sm text-black">Actual hours worked</div>
              {salaryData.trackedTimeString && (
                <div className="text-xs text-purple-600 mt-1 font-mono">
                  {salaryData.trackedTimeString}
                </div>
              )}
            </div>

            <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="h-6 w-6 text-blue-600" />
                <span className="text-lg font-semibold text-blue-800">Required Hours</span>
              </div>
              <div className="text-2xl font-bold text-blue-600">{calculation.requiredHours.toFixed(1)}</div>
              <div className="text-sm text-black">8.5 × working days</div>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Info className="h-6 w-6 text-green-600" />
                <span className="text-lg font-semibold text-green-800">Hours Difference</span>
              </div>
              <div className={`text-2xl font-bold ${calculation.hoursDifference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {calculation.hoursDifference >= 0 ? '+' : ''}{calculation.hoursDifference.toFixed(1)}
              </div>
              <div className="text-sm text-black">
                {calculation.hoursDifference >= 0 ? 'Extra hours' : 'Short hours'}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Results Table */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Info className="text-purple-600" />
            Detailed Calculation
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {/* Present Days */}
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <span className="text-lg font-semibold text-green-800">Present</span>
              </div>
              <div className="text-2xl font-bold text-green-600">{calculation.presentDays.toFixed(1)} days</div>
                             <div className="text-sm text-black">{calculation.presentHours.toFixed(1)} hours</div>
            </div>

            {/* Absent Days */}
            <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <XCircle className="h-6 w-6 text-red-600" />
                <span className="text-lg font-semibold text-red-800">Absent</span>
              </div>
              <div className="text-2xl font-bold text-red-600">{calculation.absentDays.toFixed(1)} days</div>
                             <div className="text-sm text-black">{calculation.absentHours.toFixed(1)} hours</div>
            </div>

            {/* PF Deduction */}
            <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <AlertCircle className="h-6 w-6 text-yellow-600" />
                <span className="text-lg font-semibold text-yellow-800">PF ({calculation.pfPercentage}%)</span>
              </div>
              <div className="text-2xl font-bold text-yellow-600">{formatCurrency(calculation.pfDeduction)}</div>
                             <div className="text-sm text-black">Basic: {formatCurrency(calculation.basicSalary)}</div>
            </div>

            {/* Total Deductions */}
            <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="h-6 w-6 text-orange-600" />
                <span className="text-lg font-semibold text-orange-800">Total Deductions</span>
              </div>
              <div className="text-2xl font-bold text-orange-600">{formatCurrency(calculation.totalDeductions)}</div>
                             <div className="text-sm text-black">Absent + PF</div>
            </div>
          </div>

          {/* Deduction Breakdown */}
          <div className="border-t pt-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Deduction Breakdown</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                                 <div className="flex justify-between">
                   <span className="text-black">Absent Full Days:</span>
                   <span className="font-medium text-black">{salaryData.absentFullDays} × {formatCurrency(calculation.perDaySalary)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-black">Absent Half Days:</span>
                   <span className="font-medium text-black">{salaryData.absentHalfDays} × {formatCurrency(calculation.perDaySalary * 0.5)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-black">Additional Hours:</span>
                   <span className="font-medium text-black">{salaryData.additionalAbsentHours} × {formatCurrency(calculation.perHourSalary)}</span>
                 </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Total Absent Deduction:</span>
                    <span className="text-red-600">{formatCurrency(calculation.totalAbsentDeduction)}</span>
                  </div>
                </div>
              </div>
              
                             <div className="space-y-3">
                 <div className="flex justify-between">
                   <span className="text-black">Basic Salary:</span>
                   <span className="font-medium text-black">{formatCurrency(calculation.basicSalary)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-black">PF Rate:</span>
                   <span className="font-medium text-black">
                     {salaryData.pfEnabled ? `${calculation.pfPercentage}%` : 'Disabled'}
                   </span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-black">PF Amount:</span>
                   <span className="font-medium text-black">
                     {salaryData.pfEnabled ? formatCurrency(calculation.pfDeduction) : '₹0.00'}
                   </span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-black">VPF ({salaryData.vpfPercentage}%):</span>
                   <span className="font-medium text-black">
                     {salaryData.vpfEnabled ? formatCurrency(calculation.vpfDeduction) : '₹0.00'}
                   </span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-black">Professional Tax:</span>
                   <span className="font-medium text-black">{formatCurrency(calculation.professionalTaxDeduction)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-black">ESI ({salaryData.esiPercentage}%):</span>
                   <span className="font-medium text-black">
                     {salaryData.esiEnabled ? formatCurrency(calculation.esiDeduction) : '₹0.00'}
                   </span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-black">Income Tax:</span>
                   <span className="font-medium text-black">{formatCurrency(calculation.incomeTaxDeduction)}</span>
                 </div>
                 <div className="border-t pt-2">
                   <div className="flex justify-between font-semibold">
                     <span>Total Deductions:</span>
                     <span className="text-red-600">{formatCurrency(calculation.totalDeductions)}</span>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
