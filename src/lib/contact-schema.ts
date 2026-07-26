import { z } from "zod";

export const serviceInterestOptions = [
  { value: "bookkeeping", label: "Bookkeeping" },
  { value: "accounting", label: "Accounting" },
  { value: "payroll", label: "Payroll" },
  { value: "tax", label: "Tax Preparation & Planning" },
  { value: "financial-management", label: "Financial Management" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  company: z.string().trim().min(2, "Enter your company name."),
  email: z.string().trim().min(1, "Enter your email.").email("Enter a valid email address."),
  phone: z.string().trim().optional().or(z.literal("")),
  serviceInterest: z.enum(
    ["bookkeeping", "accounting", "payroll", "tax", "financial-management", "not-sure"],
    { errorMap: () => ({ message: "Select a service." }) },
  ),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
