"use client";

import { useFormContext } from "@/lib/form-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function WorkingInfoForm() {
  const { formData, updateWorkingInfo } = useFormContext();
  const { workingInfo } = formData;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl md:text-2xl font-bold text-foreground">
          Working Information
        </h2>
        <p className="text-muted-foreground text-sm md:text-base">
          Your employment details help us recommend policies that fit your
          budget.
        </p>
      </div>

      <div className="grid gap-4 md:gap-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="company">Company Name</Label>
            <Input
              id="company"
              placeholder="Enter your company name"
              value={workingInfo.companyName}
              onChange={(e) =>
                updateWorkingInfo({ companyName: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Job Title</Label>
            <Input
              id="title"
              placeholder="e.g., Software Engineer, Manager"
              value={workingInfo.title}
              onChange={(e) => updateWorkingInfo({ title: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="income">Monthly Income (INR)</Label>
          <Input
            id="income"
            type="number"
            placeholder="e.g., 100000"
            value={workingInfo.monthlyIncome || ""}
            onChange={(e) =>
              updateWorkingInfo({ monthlyIncome: Number(e.target.value) })
            }
          />
          <p className="text-xs text-muted-foreground">
            This helps us recommend policies within your budget
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="loans">Loans Availed (if any)</Label>
          <Textarea
            id="loans"
            placeholder="List any current loans (e.g., Home loan, Car loan, Personal loan)"
            value={workingInfo.loansAvailed}
            onChange={(e) =>
              updateWorkingInfo({ loansAvailed: e.target.value })
            }
            rows={2}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="seniors">Senior Citizens at Home</Label>
            <Input
              id="seniors"
              type="number"
              min="0"
              placeholder="0"
              value={workingInfo.seniorCitizensAtHome || ""}
              onChange={(e) =>
                updateWorkingInfo({
                  seniorCitizensAtHome: Number(e.target.value),
                })
              }
            />
            <p className="text-xs text-muted-foreground">
              Family members aged 60 and above
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="children">Children at Home</Label>
            <Input
              id="children"
              type="number"
              min="0"
              placeholder="0"
              value={workingInfo.childrenAtHome || ""}
              onChange={(e) =>
                updateWorkingInfo({ childrenAtHome: Number(e.target.value) })
              }
            />
            <p className="text-xs text-muted-foreground">
              Children below 18 years
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
