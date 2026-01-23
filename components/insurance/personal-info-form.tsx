"use client";

import { useFormContext } from "@/lib/form-context";
import { calculateAge, calculateBMI } from "@/lib/policy-utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BMIIndicator } from "./bmi-indicator";

export function PersonalInfoForm() {
  const { formData, updatePersonalInfo } = useFormContext();
  const { personalInfo } = formData;

  const handleDobChange = (dob: string) => {
    const age = calculateAge(dob);
    updatePersonalInfo({ dob, age });
  };

  const handleHeightChange = (height: number) => {
    const bmi = calculateBMI(height, personalInfo.weight);
    updatePersonalInfo({ height, bmi });
  };

  const handleWeightChange = (weight: number) => {
    const bmi = calculateBMI(personalInfo.height, weight);
    updatePersonalInfo({ weight, bmi });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl md:text-2xl font-bold text-foreground">
          Personal Information
        </h2>
        <p className="text-muted-foreground text-sm md:text-base">
          Please provide your basic details to help us find the right policy for
          you.
        </p>
      </div>

      <div className="grid gap-4 md:gap-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="Enter your full name"
              value={personalInfo.name}
              onChange={(e) => updatePersonalInfo({ name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ssn">Social Security Number</Label>
            <Input
              id="ssn"
              placeholder="XXX-XX-XXXX"
              value={personalInfo.ssn}
              onChange={(e) => updatePersonalInfo({ ssn: e.target.value })}
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="dob">Date of Birth</Label>
            <Input
              id="dob"
              type="date"
              value={personalInfo.dob}
              onChange={(e) => handleDobChange(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age (Auto-calculated)</Label>
            <Input
              id="age"
              type="number"
              value={personalInfo.age || ""}
              disabled
              className="bg-muted"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="height">Height (cm)</Label>
            <Input
              id="height"
              type="number"
              placeholder="e.g., 170"
              value={personalInfo.height || ""}
              onChange={(e) => handleHeightChange(Number(e.target.value))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input
              id="weight"
              type="number"
              placeholder="e.g., 70"
              value={personalInfo.weight || ""}
              onChange={(e) => handleWeightChange(Number(e.target.value))}
            />
          </div>
        </div>

        <BMIIndicator bmi={personalInfo.bmi} />

        <div className="space-y-2">
          <Label htmlFor="hobbies">Hobbies & Activities</Label>
          <Textarea
            id="hobbies"
            placeholder="Tell us about your hobbies and regular activities (e.g., reading, hiking, sports)"
            value={personalInfo.hobbies}
            onChange={(e) => updatePersonalInfo({ hobbies: e.target.value })}
            rows={3}
          />
        </div>
      </div>
    </div>
  );
}
