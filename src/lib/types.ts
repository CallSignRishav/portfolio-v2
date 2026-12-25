import z from "zod";
import { contactFormSchema } from "./schemas";

export type ContactFormDataType = z.infer<typeof contactFormSchema>;
