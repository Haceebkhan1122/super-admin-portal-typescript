export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  salesManager: string;
  totalScanLimit: number;
  scansUsed: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Scan {
  id: string;
  userId: string;
  userName: string;
  userEmail?: string;
  salesManager: string;
  date: string;
  time: string;
  device: string;
  status: 'completed' | 'pending' | 'failed';
  vitals: {
    heartRate: number;
    bloodPressure: string;
    oxygenSaturation: number;
    temperature: number;
    respiratoryRate: number;
  };
  psychological: {
    stressLevel: string;
    sleepQuality: string;
    anxietyScore: number;
    mentalStressIndex: number; // out of 5.0
  };
  cardiovascular: {
    cholesterolLevel: string;
    triglycerides: string;
    ldlCholesterol: string;
    hdlCholesterol: string;
    cardiovascularRisk: string;
    cardiovascularDiseaseRisk: number; // percentage
    strokeRisk: number; // percentage
    heartAttackRisk: number; // percentage
  };
  bloodBiomarkers: {
    hemoglobin: number;
    wbc: number;
    platelets: number;
    vitaminD: number;
    hba1cLevel: number; // percentage
    fastingBloodGlucose: number; // percentage
  };
  physiological: {
    heartRateVariability: number; // ms (SDNN)
    cardiacWorkload: number; // dB
  };
  physical: {
    bmi: number; // kg/m2
    waistToHeightRatio: number; // percentage
    bodyShapeIndex: number;
    facialSkinAge: number;
  };
  metabolic: {
    bloodGlucose: number;
    hba1c: number;
    bmi: number;
    metabolicRisk: string;
    riskType2Diabetes: number; // percentage
    riskHypertension: number; // percentage
    riskHighCholesterol: number; // percentage
    riskHighTriglyceride: number; // percentage
    riskFattyLiver: number; // percentage
  };
  overallHealth: {
    healthScore: number; // 0-100
    riskCategory: string; // Low, Medium, High
  };
}

export interface DailyUtilization {
  date: string;
  userName: string;
  salesManager: string;
  scansUsed: number;
  assignedLimit: number;
  remainingLimit: number;
}

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@company.com',
    mobile: '+1 234-567-8901',
    salesManager: 'Sarah Johnson',
    totalScanLimit: 5000,
    scansUsed: 3245,
    status: 'active',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Emily Davis',
    email: 'emily.davis@company.com',
    mobile: '+1 234-567-8902',
    salesManager: 'Michael Chen',
    totalScanLimit: 3000,
    scansUsed: 2890,
    status: 'active',
    createdAt: '2024-02-10',
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'michael.brown@company.com',
    mobile: '+1 234-567-8903',
    salesManager: 'Sarah Johnson',
    totalScanLimit: 7500,
    scansUsed: 4321,
    status: 'active',
    createdAt: '2024-01-20',
  },
  {
    id: '4',
    name: 'Jessica Wilson',
    email: 'jessica.wilson@company.com',
    mobile: '+1 234-567-8904',
    salesManager: 'David Lee',
    totalScanLimit: 4000,
    scansUsed: 3567,
    status: 'active',
    createdAt: '2024-03-01',
  },
  {
    id: '5',
    name: 'David Martinez',
    email: 'david.martinez@company.com',
    mobile: '+1 234-567-8905',
    salesManager: 'Michael Chen',
    totalScanLimit: 2000,
    scansUsed: 1234,
    status: 'inactive',
    createdAt: '2024-02-15',
  },
  {
    id: '6',
    name: 'Sarah Anderson',
    email: 'sarah.anderson@company.com',
    mobile: '+1 234-567-8906',
    salesManager: 'Sarah Johnson',
    totalScanLimit: 6000,
    scansUsed: 5234,
    status: 'active',
    createdAt: '2024-01-25',
  },
  {
    id: '7',
    name: 'Robert Taylor',
    email: 'robert.taylor@company.com',
    mobile: '+1 234-567-8907',
    salesManager: 'David Lee',
    totalScanLimit: 5500,
    scansUsed: 4123,
    status: 'active',
    createdAt: '2024-02-20',
  },
  {
    id: '8',
    name: 'Lisa Garcia',
    email: 'lisa.garcia@company.com',
    mobile: '+1 234-567-8908',
    salesManager: 'Michael Chen',
    totalScanLimit: 3500,
    scansUsed: 2876,
    status: 'active',
    createdAt: '2024-03-05',
  },
];

export const mockScans: Scan[] = [
  {
    id: 'SCAN-001',
    userId: '1',
    userName: 'John Smith',
    salesManager: 'Sarah Johnson',
    date: '2024-12-17',
    time: '09:15 AM',
    device: 'VS-Device-001',
    status: 'completed',
    vitals: {
      heartRate: 72,
      bloodPressure: '120/80',
      oxygenSaturation: 98,
      temperature: 98.6,
      respiratoryRate: 16,
    },
    psychological: {
      stressLevel: 'Moderate',
      sleepQuality: 'Good',
      anxietyScore: 3,
      mentalStressIndex: 3.5,
    },
    cardiovascular: {
      cholesterolLevel: 'Normal',
      triglycerides: '145 mg/dL',
      ldlCholesterol: '100 mg/dL',
      hdlCholesterol: '55 mg/dL',
      cardiovascularRisk: 'Low',
      cardiovascularDiseaseRisk: 5,
      strokeRisk: 3,
      heartAttackRisk: 2,
    },
    bloodBiomarkers: {
      hemoglobin: 14.5,
      wbc: 7200,
      platelets: 250000,
      vitaminD: 35,
      hba1cLevel: 5.4,
      fastingBloodGlucose: 95,
    },
    physiological: {
      heartRateVariability: 100,
      cardiacWorkload: 50,
    },
    physical: {
      bmi: 24.5,
      waistToHeightRatio: 50,
      bodyShapeIndex: 20,
      facialSkinAge: 30,
    },
    metabolic: {
      bloodGlucose: 95,
      hba1c: 5.4,
      bmi: 24.5,
      metabolicRisk: 'Low',
      riskType2Diabetes: 5,
      riskHypertension: 10,
      riskHighCholesterol: 5,
      riskHighTriglyceride: 5,
      riskFattyLiver: 5,
    },
    overallHealth: {
      healthScore: 85,
      riskCategory: 'Low',
    },
  },
  {
    id: 'SCAN-002',
    userId: '2',
    userName: 'Emily Davis',
    salesManager: 'Michael Chen',
    date: '2024-12-17',
    time: '10:30 AM',
    device: 'VS-Device-002',
    status: 'completed',
    vitals: {
      heartRate: 68,
      bloodPressure: '118/76',
      oxygenSaturation: 99,
      temperature: 98.4,
      respiratoryRate: 15,
    },
    psychological: {
      stressLevel: 'Low',
      sleepQuality: 'Excellent',
      anxietyScore: 2,
      mentalStressIndex: 2.5,
    },
    cardiovascular: {
      cholesterolLevel: 'Normal',
      triglycerides: '130 mg/dL',
      ldlCholesterol: '95 mg/dL',
      hdlCholesterol: '60 mg/dL',
      cardiovascularRisk: 'Low',
      cardiovascularDiseaseRisk: 4,
      strokeRisk: 2,
      heartAttackRisk: 1,
    },
    bloodBiomarkers: {
      hemoglobin: 13.8,
      wbc: 6800,
      platelets: 240000,
      vitaminD: 42,
      hba1cLevel: 5.2,
      fastingBloodGlucose: 88,
    },
    physiological: {
      heartRateVariability: 110,
      cardiacWorkload: 55,
    },
    physical: {
      bmi: 22.8,
      waistToHeightRatio: 45,
      bodyShapeIndex: 18,
      facialSkinAge: 28,
    },
    metabolic: {
      bloodGlucose: 88,
      hba1c: 5.2,
      bmi: 22.8,
      metabolicRisk: 'Low',
      riskType2Diabetes: 4,
      riskHypertension: 8,
      riskHighCholesterol: 4,
      riskHighTriglyceride: 4,
      riskFattyLiver: 4,
    },
    overallHealth: {
      healthScore: 90,
      riskCategory: 'Low',
    },
  },
  {
    id: 'SCAN-003',
    userId: '3',
    userName: 'Michael Brown',
    salesManager: 'Sarah Johnson',
    date: '2024-12-17',
    time: '11:45 AM',
    device: 'VS-Device-003',
    status: 'completed',
    vitals: {
      heartRate: 78,
      bloodPressure: '128/82',
      oxygenSaturation: 97,
      temperature: 98.7,
      respiratoryRate: 17,
    },
    psychological: {
      stressLevel: 'High',
      sleepQuality: 'Fair',
      anxietyScore: 6,
      mentalStressIndex: 4.5,
    },
    cardiovascular: {
      cholesterolLevel: 'Borderline High',
      triglycerides: '175 mg/dL',
      ldlCholesterol: '130 mg/dL',
      hdlCholesterol: '48 mg/dL',
      cardiovascularRisk: 'Moderate',
      cardiovascularDiseaseRisk: 10,
      strokeRisk: 5,
      heartAttackRisk: 3,
    },
    bloodBiomarkers: {
      hemoglobin: 15.2,
      wbc: 7500,
      platelets: 265000,
      vitaminD: 28,
      hba1cLevel: 5.8,
      fastingBloodGlucose: 110,
    },
    physiological: {
      heartRateVariability: 90,
      cardiacWorkload: 45,
    },
    physical: {
      bmi: 26.3,
      waistToHeightRatio: 55,
      bodyShapeIndex: 22,
      facialSkinAge: 32,
    },
    metabolic: {
      bloodGlucose: 110,
      hba1c: 5.8,
      bmi: 26.3,
      metabolicRisk: 'Moderate',
      riskType2Diabetes: 10,
      riskHypertension: 12,
      riskHighCholesterol: 10,
      riskHighTriglyceride: 10,
      riskFattyLiver: 10,
    },
    overallHealth: {
      healthScore: 75,
      riskCategory: 'Medium',
    },
  },
  {
    id: 'SCAN-004',
    userId: '4',
    userName: 'Jessica Wilson',
    salesManager: 'David Lee',
    date: '2024-12-16',
    time: '02:20 PM',
    device: 'VS-Device-001',
    status: 'completed',
    vitals: {
      heartRate: 75,
      bloodPressure: '122/78',
      oxygenSaturation: 98,
      temperature: 98.5,
      respiratoryRate: 16,
    },
    psychological: {
      stressLevel: 'Moderate',
      sleepQuality: 'Good',
      anxietyScore: 4,
      mentalStressIndex: 3.0,
    },
    cardiovascular: {
      cholesterolLevel: 'Normal',
      triglycerides: '140 mg/dL',
      ldlCholesterol: '105 mg/dL',
      hdlCholesterol: '58 mg/dL',
      cardiovascularRisk: 'Low',
      cardiovascularDiseaseRisk: 6,
      strokeRisk: 3,
      heartAttackRisk: 2,
    },
    bloodBiomarkers: {
      hemoglobin: 14.1,
      wbc: 7000,
      platelets: 245000,
      vitaminD: 38,
      hba1cLevel: 5.3,
      fastingBloodGlucose: 92,
    },
    physiological: {
      heartRateVariability: 105,
      cardiacWorkload: 52,
    },
    physical: {
      bmi: 23.7,
      waistToHeightRatio: 50,
      bodyShapeIndex: 20,
      facialSkinAge: 30,
    },
    metabolic: {
      bloodGlucose: 92,
      hba1c: 5.3,
      bmi: 23.7,
      metabolicRisk: 'Low',
      riskType2Diabetes: 6,
      riskHypertension: 10,
      riskHighCholesterol: 6,
      riskHighTriglyceride: 6,
      riskFattyLiver: 6,
    },
    overallHealth: {
      healthScore: 80,
      riskCategory: 'Low',
    },
  },
  {
    id: 'SCAN-005',
    userId: '1',
    userName: 'John Smith',
    salesManager: 'Sarah Johnson',
    date: '2024-12-16',
    time: '03:45 PM',
    device: 'VS-Device-002',
    status: 'pending',
    vitals: {
      heartRate: 0,
      bloodPressure: '0/0',
      oxygenSaturation: 0,
      temperature: 0,
      respiratoryRate: 0,
    },
    psychological: {
      stressLevel: 'Pending',
      sleepQuality: 'Pending',
      anxietyScore: 0,
      mentalStressIndex: 0,
    },
    cardiovascular: {
      cholesterolLevel: 'Pending',
      triglycerides: 'Pending',
      ldlCholesterol: 'Pending',
      hdlCholesterol: 'Pending',
      cardiovascularRisk: 'Pending',
      cardiovascularDiseaseRisk: 0,
      strokeRisk: 0,
      heartAttackRisk: 0,
    },
    bloodBiomarkers: {
      hemoglobin: 0,
      wbc: 0,
      platelets: 0,
      vitaminD: 0,
      hba1cLevel: 0,
      fastingBloodGlucose: 0,
    },
    physiological: {
      heartRateVariability: 0,
      cardiacWorkload: 0,
    },
    physical: {
      bmi: 0,
      waistToHeightRatio: 0,
      bodyShapeIndex: 0,
      facialSkinAge: 0,
    },
    metabolic: {
      bloodGlucose: 0,
      hba1c: 0,
      bmi: 0,
      metabolicRisk: 'Pending',
      riskType2Diabetes: 0,
      riskHypertension: 0,
      riskHighCholesterol: 0,
      riskHighTriglyceride: 0,
      riskFattyLiver: 0,
    },
    overallHealth: {
      healthScore: 0,
      riskCategory: 'Pending',
    },
  },
];

export const mockDailyUtilization: DailyUtilization[] = [
  {
    date: '2024-12-17',
    userName: 'John Smith',
    salesManager: 'Sarah Johnson',
    scansUsed: 45,
    assignedLimit: 100,
    remainingLimit: 55,
  },
  {
    date: '2024-12-17',
    userName: 'Emily Davis',
    salesManager: 'Michael Chen',
    scansUsed: 38,
    assignedLimit: 80,
    remainingLimit: 42,
  },
  {
    date: '2024-12-17',
    userName: 'Michael Brown',
    salesManager: 'Sarah Johnson',
    scansUsed: 52,
    assignedLimit: 120,
    remainingLimit: 68,
  },
  {
    date: '2024-12-16',
    userName: 'Jessica Wilson',
    salesManager: 'David Lee',
    scansUsed: 41,
    assignedLimit: 90,
    remainingLimit: 49,
  },
  {
    date: '2024-12-16',
    userName: 'Sarah Anderson',
    salesManager: 'Sarah Johnson',
    scansUsed: 67,
    assignedLimit: 100,
    remainingLimit: 33,
  },
  {
    date: '2024-12-16',
    userName: 'Robert Taylor',
    salesManager: 'David Lee',
    scansUsed: 55,
    assignedLimit: 110,
    remainingLimit: 55,
  },
  {
    date: '2024-12-15',
    userName: 'Lisa Garcia',
    salesManager: 'Michael Chen',
    scansUsed: 34,
    assignedLimit: 70,
    remainingLimit: 36,
  },
  {
    date: '2024-12-15',
    userName: 'John Smith',
    salesManager: 'Sarah Johnson',
    scansUsed: 48,
    assignedLimit: 100,
    remainingLimit: 52,
  },
];

// Daily usage data for chart
export const dailyUsageData = [
  { date: 'Dec 10', scans: 1234 },
  { date: 'Dec 11', scans: 1456 },
  { date: 'Dec 12', scans: 1289 },
  { date: 'Dec 13', scans: 1567 },
  { date: 'Dec 14', scans: 1890 },
  { date: 'Dec 15', scans: 1678 },
  { date: 'Dec 16', scans: 1923 },
  { date: 'Dec 17', scans: 2145 },
];

// Usage by sales manager data for donut chart
export const usageBySalesManager = [
  { name: 'Sarah Johnson', value: 12456, fill: '#3b82f6' },
  { name: 'Michael Chen', value: 9876, fill: '#10b981' },
  { name: 'David Lee', value: 8234, fill: '#f59e0b' },
  { name: 'Others', value: 5678, fill: '#6b7280' },
];