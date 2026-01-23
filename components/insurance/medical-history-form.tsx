"use client";

import { useFormContext } from "@/lib/form-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export function MedicalHistoryForm() {
  const { formData, updateMedicalHistory } = useFormContext();
  const { medicalHistory } = formData;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl md:text-2xl font-bold text-foreground">
          Medical History
        </h2>
        <p className="text-muted-foreground text-sm md:text-base">
          Share your medical background to help us recommend the most suitable
          coverage.
        </p>
      </div>

      <div className="grid gap-4 md:gap-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="bloodGroup">Blood Group</Label>
            <Select
              value={medicalHistory.bloodGroup}
              onValueChange={(value) =>
                updateMedicalHistory({ bloodGroup: value })
              }
            >
              <SelectTrigger id="bloodGroup">
                <SelectValue placeholder="Select blood group" />
              </SelectTrigger>
              <SelectContent>
                {bloodGroups.map((group) => (
                  <SelectItem key={group} value={group}>
                    {group}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="allergies">Allergies (if any)</Label>
            <Input
              id="allergies"
              placeholder="e.g., Peanuts, Penicillin, Dust"
              value={medicalHistory.allergies}
              onChange={(e) =>
                updateMedicalHistory({ allergies: e.target.value })
              }
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="operations">Operations Undergone (if any)</Label>
          <Textarea
            id="operations"
            placeholder="List any surgeries or major medical procedures you've had"
            value={medicalHistory.operations}
            onChange={(e) =>
              updateMedicalHistory({ operations: e.target.value })
            }
            rows={2}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border">
            <div>
              <Label htmlFor="sinus" className="text-sm font-medium">
                Sinus Issues
              </Label>
              <p className="text-xs text-muted-foreground">
                Do you have sinus problems?
              </p>
            </div>
            <Switch
              id="sinus"
              checked={medicalHistory.hasSinus}
              onCheckedChange={(checked) =>
                updateMedicalHistory({ hasSinus: checked })
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="stress">Stress Level</Label>
            <Select
              value={medicalHistory.stressLevel}
              onValueChange={(value) =>
                updateMedicalHistory({ stressLevel: value })
              }
            >
              <SelectTrigger id="stress">
                <SelectValue placeholder="Select stress level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sleep">Sleeping Routine</Label>
            <Select
              value={medicalHistory.sleepingRoutine}
              onValueChange={(value) =>
                updateMedicalHistory({ sleepingRoutine: value })
              }
            >
              <SelectTrigger id="sleep">
                <SelectValue placeholder="Select sleep pattern" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="regular">Regular (7-8 hours)</SelectItem>
                <SelectItem value="irregular">Irregular</SelectItem>
                <SelectItem value="insufficient">
                  Insufficient {"(<"}6 hours)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="concerns">Any Other Health Concerns</Label>
          <Textarea
            id="concerns"
            placeholder="Share any other health conditions or concerns you'd like us to know about"
            value={medicalHistory.otherHealthConcerns}
            onChange={(e) =>
              updateMedicalHistory({ otherHealthConcerns: e.target.value })
            }
            rows={3}
          />
        </div>
      </div>
    </div>
  );
}
