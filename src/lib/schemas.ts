import z from "zod";

// Matches text with at least one visible character. trim() keeps zero-width characters.
const visibleText = /[^\s\p{C}]/u;

export const contactFormSchema = z.object({
	name: z
		.string()
		.trim()
		.min(2, { error: "Name is too short" })
		.max(50, { error: "Name is too long" })
		.regex(visibleText, { error: "Name can't be blank" }),
	email: z.email({ error: "Email is invalid" }),
	message: z
		.string()
		.trim()
		.min(2, { error: "Message is too short" })
		.max(500, { error: "Message is too long" })
		.regex(visibleText, { error: "Message can't be blank" }),
});
