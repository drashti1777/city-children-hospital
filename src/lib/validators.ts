import { z } from "zod";

const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s-]{8,16}$/, "Enter a valid phone number");

/** Accepts today onward. The 36h slack avoids rejecting "today" because of server/client timezone differences. */
const futureDate = z
  .string()
  .min(1, "Choose a preferred date")
  .refine((v) => !Number.isNaN(Date.parse(v)) && Date.parse(v) >= Date.now() - 36 * 3600 * 1000, "Choose today or a later date");

export const appointmentSchema = z.object({
  parentName: z.string().trim().min(2, "Enter parent or guardian name").max(100),
  phone,
  email: z.string().trim().email("Enter a valid email").or(z.literal("")),
  childName: z.string().trim().min(2, "Enter child's name").max(100),
  childAge: z.string().trim().min(1, "Enter child's age").max(30),
  gender: z.enum(["Male", "Female", "Other"], { message: "Select gender" }),
  weight: z.string().trim().min(1, "Enter child's weight").max(20),
  speciality: z.string().trim().min(1, "Select a speciality"),
  doctor: z.string().trim().max(100).optional(),
  date: futureDate,
  time: z.string().max(10).optional(),
  message: z.string().trim().max(500, "Please keep this under 500 characters").optional(),
  website: z.string().max(0).optional(), // honeypot
});
export type AppointmentInput = z.infer<typeof appointmentSchema>;

export const contactSchema = z.object({
  parentName: z.string().trim().min(2, "Enter your name").max(100),
  phone,
  email: z.string().trim().email("Enter a valid email"),
  subject: z.string().trim().min(3, "Enter a subject").max(120),
  message: z.string().trim().min(10, "Message is too short").max(2000),
  website: z.string().max(0).optional(), // honeypot
});
export type ContactInput = z.infer<typeof contactSchema>;
