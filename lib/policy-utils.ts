import type { FormData, PolicyRecommendation, PolicyType } from "./types";

const policies: Record<PolicyType, PolicyRecommendation> = {
  basic: {
    type: "basic",
    name: "Essential Care",
    monthlyPremium: 2999,
    coverage: 500000,
    features: [
      "Hospitalization coverage up to 5 Lakhs",
      "Pre & post hospitalization expenses",
      "Ambulance charges covered",
      "Day care procedures",
      "Basic health checkup annually",
    ],
    description:
      "Perfect for individuals and small families looking for essential health coverage at an affordable price.",
  },
  medium: {
    type: "medium",
    name: "Family Shield",
    monthlyPremium: 5999,
    coverage: 1500000,
    features: [
      "Hospitalization coverage up to 15 Lakhs",
      "Pre & post hospitalization expenses",
      "Ambulance charges covered",
      "Day care procedures",
      "Comprehensive health checkup annually",
      "Critical illness cover (25 illnesses)",
      "Maternity benefits",
      "No room rent capping",
      "Restoration of sum insured",
    ],
    description:
      "Comprehensive coverage for growing families with enhanced benefits and critical illness protection.",
  },
  premium: {
    type: "premium",
    name: "Elite Health Plus",
    monthlyPremium: 12999,
    coverage: 5000000,
    features: [
      "Hospitalization coverage up to 50 Lakhs",
      "Pre & post hospitalization expenses",
      "Ambulance charges covered",
      "Day care procedures",
      "Executive health checkup annually",
      "Critical illness cover (50+ illnesses)",
      "Maternity benefits with newborn cover",
      "No room rent capping",
      "Unlimited restoration of sum insured",
      "International coverage",
      "Air ambulance services",
      "Second opinion from global experts",
      "Personal health concierge",
      "Mental wellness support",
    ],
    description:
      "Premium healthcare experience with global coverage, unlimited benefits, and personalized health management.",
  },
};

export function calculateBMI(height: number, weight: number): number {
  if (height <= 0 || weight <= 0) return 0;
  const heightInMeters = height / 100;
  return Number((weight / (heightInMeters * heightInMeters)).toFixed(1));
}

export function getBMICategory(bmi: number): {
  category: string;
  status: "healthy" | "warning" | "danger";
} {
  if (bmi === 0) return { category: "Enter details", status: "healthy" };
  if (bmi < 18.5) return { category: "Underweight", status: "warning" };
  if (bmi < 25) return { category: "Healthy", status: "healthy" };
  if (bmi < 30) return { category: "Overweight", status: "warning" };
  return { category: "Obese", status: "danger" };
}

export function calculateAge(dob: string): number {
  if (!dob) return 0;
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }
  return age;
}

export function getRecommendedPolicy(
  formData: FormData
): PolicyRecommendation {
  const { monthlyIncome, seniorCitizensAtHome, childrenAtHome } =
    formData.workingInfo;
  const { bmi, age } = formData.personalInfo;
  const { hasSinus, stressLevel } = formData.medicalHistory;

  // Base recommendation on income
  let baseType: PolicyType = "basic";

  if (monthlyIncome >= 200000) {
    baseType = "premium";
  } else if (monthlyIncome >= 100000) {
    baseType = "medium";
  }

  // Upgrade factors
  let upgradeScore = 0;

  // Age factor - older individuals need better coverage
  if (age > 50) upgradeScore += 2;
  else if (age > 40) upgradeScore += 1;

  // Dependents factor
  if (seniorCitizensAtHome > 0) upgradeScore += 1;
  if (childrenAtHome > 1) upgradeScore += 1;

  // Health factors
  if (bmi > 30 || bmi < 18.5) upgradeScore += 1;
  if (hasSinus) upgradeScore += 0.5;
  if (stressLevel === "high") upgradeScore += 0.5;

  // Apply upgrade logic
  if (upgradeScore >= 3 && baseType === "basic") {
    return policies.medium;
  }
  if (upgradeScore >= 4 && baseType === "medium") {
    return policies.premium;
  }

  return policies[baseType];
}

export function getAllPolicies(): PolicyRecommendation[] {
  return [policies.basic, policies.medium, policies.premium];
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
