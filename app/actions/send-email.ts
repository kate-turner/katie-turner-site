"use server";

import { resend } from "@/app/lib/resend";

export type FormState = {
    success: boolean;
    message: string;
} | null;

export async function sendEmail(
    _prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    if (!name || !email || !message) {
        return { success: false, message: "Please fill in all fields." };
    }

    try {
        const { error } = await resend.emails.send({
            from: "KTurner Dev Customer <onboarding@resend.dev>",
            to: ["turnerkate578@gmail.com"],
            subject: `New message from ${name}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
            `,
            replyTo: email,
        });

        if (error) {
            return { success: false, message: "Failed to send message. Please try again." };
        }

        return { success: true, message: "Message sent successfully! I'll get back to you soon." };
    } catch {
        return { success: false, message: "Something went wrong. Please try again." };
    }
}



