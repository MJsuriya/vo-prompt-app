export interface PersonalInfo {
  name: string;
  ssn: string;
  dob: string;
  age: number;
  height: number; // in cm
  weight: number; // in kg
  bmi: number;
  hobbies: string;
}

export interface MedicalHistory {
  bloodGroup: string;
  allergies: string;
  operations: string;
  hasSinus: boolean;
  stressLevel: string;
  sleepingRoutine: string;
  otherHealthConcerns: string;
}

export interface WorkingInfo {
  companyName: string;
  title: string;
  monthlyIncome: number;
  loansAvailed: string;
  seniorCitizensAtHome: number;
  childrenAtHome: number;
}

export interface FormData {
  personalInfo: PersonalInfo;
  medicalHistory: MedicalHistory;
  workingInfo: WorkingInfo;
}

export type PolicyType = "basic" | "medium" | "premium";

export interface PolicyRecommendation {
  type: PolicyType;
  name: string;
  monthlyPremium: number;
  coverage: number;
  features: string[];
  description: string;
}
