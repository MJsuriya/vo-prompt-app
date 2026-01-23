"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { FormData, PersonalInfo, MedicalHistory, WorkingInfo } from "./types";

const initialPersonalInfo: PersonalInfo = {
  name: "",
  ssn: "",
  dob: "",
  age: 0,
  height: 0,
  weight: 0,
  bmi: 0,
  hobbies: "",
};

const initialMedicalHistory: MedicalHistory = {
  bloodGroup: "",
  allergies: "",
  operations: "",
  hasSinus: false,
  stressLevel: "low",
  sleepingRoutine: "regular",
  otherHealthConcerns: "",
};

const initialWorkingInfo: WorkingInfo = {
  companyName: "",
  title: "",
  monthlyIncome: 0,
  loansAvailed: "",
  seniorCitizensAtHome: 0,
  childrenAtHome: 0,
};

interface FormContextType {
  formData: FormData;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  updatePersonalInfo: (data: Partial<PersonalInfo>) => void;
  updateMedicalHistory: (data: Partial<MedicalHistory>) => void;
  updateWorkingInfo: (data: Partial<WorkingInfo>) => void;
  resetForm: () => void;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export function FormProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    personalInfo: initialPersonalInfo,
    medicalHistory: initialMedicalHistory,
    workingInfo: initialWorkingInfo,
  });

  const updatePersonalInfo = (data: Partial<PersonalInfo>) => {
    setFormData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...data },
    }));
  };

  const updateMedicalHistory = (data: Partial<MedicalHistory>) => {
    setFormData((prev) => ({
      ...prev,
      medicalHistory: { ...prev.medicalHistory, ...data },
    }));
  };

  const updateWorkingInfo = (data: Partial<WorkingInfo>) => {
    setFormData((prev) => ({
      ...prev,
      workingInfo: { ...prev.workingInfo, ...data },
    }));
  };

  const resetForm = () => {
    setFormData({
      personalInfo: initialPersonalInfo,
      medicalHistory: initialMedicalHistory,
      workingInfo: initialWorkingInfo,
    });
    setCurrentStep(1);
  };

  return (
    <FormContext.Provider
      value={{
        formData,
        currentStep,
        setCurrentStep,
        updatePersonalInfo,
        updateMedicalHistory,
        updateWorkingInfo,
        resetForm,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
}
