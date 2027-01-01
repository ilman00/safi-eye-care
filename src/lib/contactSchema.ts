import { z } from "zod";

/* Rules for the message form on the contact page.
   Use the same schema on the server when messages are saved to the database. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100, "This name is too long."),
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
  topic: z.string().min(1, "Please choose a topic.").max(100),
  message: z.string().trim().min(5, "Please write your message.").max(1000, "Please keep the message under 1000 characters."),
});

export type ContactMessage = z.infer<typeof contactSchema>;
