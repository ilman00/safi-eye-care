import { z } from "zod";

/* Rules for the patient's details on the booking page.
   Use the same schema on the server when bookings are saved to the database. */
export const bookingDetailsSchema = z.object({
  name: z.string().trim().min(2, "Please enter the patient's full name.").max(100, "This name is too long."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]+$/, "Please enter a phone number, such as 0300 1234567.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, "Please enter the full phone number, such as 0300 1234567."),
  email: z
    .string()
    .trim()
    .max(200, "This email address is too long.")
    .regex(/^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please check the email address, or leave it empty."),
  age: z
    .string()
    .trim()
    .regex(/^$|^(\d{1,2}|1[01]\d|120)$/, "Please enter the age in years, or leave it empty."),
  notes: z.string().trim().max(500, "Please keep the notes under 500 characters."),
  consent: z.boolean().refine((value) => value, "Please tick this box to continue."),
});

export type BookingDetails = z.infer<typeof bookingDetailsSchema>;
