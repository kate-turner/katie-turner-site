"use client";

import { useActionState } from "react";
import { sendEmail } from "@/app/actions/send-email";

export default function ContactForm() {
    const [state, formAction, isPending] = useActionState(sendEmail, null);

    return (
        <section id="contact" className="px-10 py-20 bg-[#faf7f4]">
            <div className="max-w-xl mx-auto">
                <h2 className="text-3xl mb-8 text-center">Get in Touch</h2>

                <form action={formAction} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#e08a67] focus:border-transparent"
                            placeholder="Your name"
                            aria-label="Your name"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#e08a67] focus:border-transparent"
                            placeholder="your@email.com"
                            aria-label="Your email address"
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={4}
                            className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#e08a67] focus:border-transparent resize-none"
                            placeholder="How can I help you?"
                            aria-label="Your message"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-[#e08a67] text-white px-6 py-3 rounded-md hover:bg-[#d07a57] transition disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Send message"
                    >
                        {isPending ? "Sending..." : "Send Message"}
                    </button>

                    {state?.success && (
                        <p className="text-green-600 text-center" role="alert">
                            {state.message}
                        </p>
                    )}

                    {state?.success === false && (
                        <p className="text-red-600 text-center" role="alert">
                            {state.message}
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}

