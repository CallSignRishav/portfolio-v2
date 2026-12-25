"use client";

import { sendEmail } from "@/Hooks/email";
import { contactFormSchema } from "@/lib/schemas";
import { ContactFormDataType } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "./ui/button";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";
import { Textarea } from "./ui/textarea";

const ContactForm = () => {
	const rhForm = useForm<ContactFormDataType>({
		resolver: zodResolver(contactFormSchema),
		defaultValues: {
			name: "",
			email: "",
			message: "",
		},
		mode: "onTouched",
	});

	const contactFormSubmit = async (fData: ContactFormDataType) => {
		// The request itself can fail, for example when the visitor is offline
		const { success, message } = await sendEmail(fData).catch(() => ({
			success: false,
			message: "Error sending email",
		}));

		if (!success) {
			toast.error(message);
		}

		if (success) {
			rhForm.reset();

			toast.success(message);
		}
	};

	return (
		<>
			<Form {...rhForm}>
				<form
					noValidate
					onSubmit={rhForm.handleSubmit(contactFormSubmit)}
					className="space-y-8">
					<FormField
						control={rhForm.control}
						name="name"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-white/50">
									Name
								</FormLabel>
								<FormControl>
									<Input
										className="h-11 rounded-none border-white/20 text-slate-200 placeholder:text-white/50 focus-visible:border-blue-400 focus-visible:ring-blue-400/40 lg:h-9"
										placeholder="Enter your name"
										autoComplete="name"
										{...field}
									/>
								</FormControl>

								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={rhForm.control}
						name="email"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-white/50">
									Email
								</FormLabel>
								<FormControl>
									<Input
										className="h-11 rounded-none border-white/20 text-slate-200 placeholder:text-white/50 focus-visible:border-blue-400 focus-visible:ring-blue-400/40 lg:h-9"
										placeholder="email@example.com"
										type="email"
										autoComplete="email"
										{...field}
									/>
								</FormControl>

								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={rhForm.control}
						name="message"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="text-white/50">
									Message
								</FormLabel>
								<FormControl>
									<Textarea
										className="min-h-28 rounded-none border-white/20 text-slate-200 placeholder:text-white/50 focus-visible:border-blue-400 focus-visible:ring-blue-400/40 lg:min-h-24"
										placeholder="Enter your message"
										{...field}
									/>
								</FormControl>

								<FormMessage />
							</FormItem>
						)}
					/>

					<div className="flex justify-end">
						<Button
							asChild
							type="submit"
							size={"lg"}
							disabled={rhForm.formState.isSubmitting}
							className="h-11 w-28 cursor-pointer rounded-none bg-slate-900/75 text-slate-200 shadow-white/10 transition-[background-color,box-shadow] hover:bg-slate-900/50 hover:shadow-md focus-visible:ring-blue-400 lg:h-10">
							<motion.button
								whileHover={{ y: -2 }}
								whileTap={{ scale: 0.96 }}>
								<AnimatePresence
									mode="wait"
									initial={false}>
									<motion.span
										key={
											rhForm.formState.isSubmitting
												? "sending"
												: "idle"
										}
										initial={{ opacity: 0, y: 6 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: -6 }}
										transition={{ duration: 0.15 }}>
										{rhForm.formState.isSubmitting ? (
											<Spinner />
										) : (
											"Submit"
										)}
									</motion.span>
								</AnimatePresence>
							</motion.button>
						</Button>
					</div>
				</form>
			</Form>
		</>
	);
};

export default ContactForm;
