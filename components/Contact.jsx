"use client";

import { useRef, useState } from "react";
import { AlertCircle, CheckCircle, Github, Linkedin, Mail, MapPin, Phone, Send, X } from "lucide-react";
import { useProfile } from "@/context/ProfileContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
    const { profile } = useProfile();
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
    const [fieldErrors, setFieldErrors] = useState({});
    const [honeypot, setHoneypot] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [notification, setNotification] = useState({ show: false, type: "success", message: "" });
    const notificationTimer = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((current) => ({ ...current, [name]: value }));
        setFieldErrors((current) => {
            if (!current[name]) return current;
            const next = { ...current };
            delete next[name];
            return next;
        });
    };

    const showNotification = (type, message) => {
        if (notificationTimer.current) clearTimeout(notificationTimer.current);
        setNotification({ show: true, type, message });
        notificationTimer.current = setTimeout(
            () => setNotification({ show: false, type: "success", message: "" }),
            type === "error" ? 7000 : 5000
        );
    };

    const targetEmail = profile?.email || "kevinadiputra66@gmail.com";
    const targetPhone = profile?.phone || "+62 821-8185-7340";

    const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(
        formData.subject || "Portfolio Inquiry"
    )}&body=${encodeURIComponent(
        `Hi ${profile?.name?.split(" ")[0] || "Kevin"},\n\nName: ${formData.name}\nEmail: ${
            formData.email
        }\n\nMessage:\n${formData.message}`
    )}`;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        const localErrors = {};
        if (formData.name.trim().length < 2) localErrors.name = "Name must be at least 2 characters.";
        if (!EMAIL_PATTERN.test(formData.email.trim())) localErrors.email = "Please enter a valid email address.";
        if (!formData.subject.trim()) localErrors.subject = "Subject is required.";
        if (formData.message.trim().length < 10) localErrors.message = "Message must be at least 10 characters.";

        setFieldErrors(localErrors);
        if (Object.keys(localErrors).length > 0) {
            showNotification("error", "Please review the highlighted fields before sending.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    website: honeypot,
                    sourcePage: typeof window !== "undefined" ? window.location.href.slice(0, 200) : "",
                }),
            });
            const payload = await response.json().catch(() => ({}));

            if (!response.ok) {
                if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
                throw new Error(payload.error || "Unable to send message.");
            }

            setFormData({ name: "", email: "", subject: "", message: "" });
            setHoneypot("");
            setFieldErrors({});
            showNotification(
                "success",
                "Message received. Thank you — I will respond via email shortly."
            );
        } catch (error) {
            showNotification(
                "error",
                error.message || "Unable to send message right now. Please try email directly."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactInfo = [
        {
            icon: Mail,
            title: "Email",
            content: targetEmail,
            link: `mailto:${targetEmail}`,
        },
        {
            icon: Phone,
            title: "Phone / WhatsApp",
            content: targetPhone,
            link: `tel:${targetPhone.replace(/\s|-/g, "")}`,
        },
        {
            icon: MapPin,
            title: "Location",
            content: profile?.location || "Palembang, Indonesia",
            link: null,
        },
    ];

    const socialLinks = [
        {
            icon: Github,
            href: profile?.github || "https://github.com/Kevinadiputra",
            label: "GitHub",
        },
        {
            icon: Linkedin,
            href:
                profile?.linkedin ||
                "https://www.linkedin.com/in/kevin-adiputra-mahesa",
            label: "LinkedIn",
        },
    ];

    return (
        <section id="contact" className="relative bg-secondary py-20 sm:py-24">
            <div className="section-shell">
                <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="section-kicker mb-2.5">07 / Contact</p>
                        <h2 className="h2">Get in Touch</h2>
                    </div>
                    <p className="section-copy">
                        Open to Data Science, Machine Learning, MLOps, and Cloud Infrastructure roles, internships, or applied technical collaborations.
                    </p>
                </div>

                <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 items-start">
                    {/* Left Column: Direct Channels Ledger */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="space-y-3 border-l-2 border-accent pl-4">
                            <div className="text-xs font-mono text-accent uppercase tracking-wider">
                                {profile?.availabilityStatus || "Open to Data Science, ML & MLOps roles"}
                            </div>
                            <p className="text-sm text-ink-muted leading-relaxed">
                                Reach out via email, LinkedIn, or the form alongside to discuss an opportunity, dataset, or technical role.
                            </p>
                        </div>

                        <dl className="divide-y divide-ink/10 border-t border-b border-ink/10">
                            {contactInfo.map((info) => {
                                const Icon = info.icon;
                                return (
                                    <div key={info.title} className="py-4 flex items-center gap-3.5">
                                        <Icon size={16} className="text-accent shrink-0" />
                                        <div className="min-w-0">
                                            <dt className="text-[11px] font-mono uppercase tracking-wider text-ink-subtle">
                                                {info.title}
                                            </dt>
                                            <dd className="text-sm text-ink font-medium truncate mt-0.5">
                                                {info.link ? (
                                                    <a
                                                        href={info.link}
                                                        className="hover:text-accent transition-colors"
                                                    >
                                                        {info.content}
                                                    </a>
                                                ) : (
                                                    info.content
                                                )}
                                            </dd>
                                        </div>
                                    </div>
                                );
                            })}
                        </dl>

                        <div>
                            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-ink-subtle">
                                Profiles
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {socialLinks.map((social) => {
                                    const Icon = social.icon;
                                    return (
                                        <a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-sm btn-tertiary"
                                            aria-label={social.label}
                                        >
                                            <Icon size={15} />
                                            <span>{social.label}</span>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Message Form */}
                    <div className="lg:col-span-7 rounded-md border border-ink/12 bg-primary p-5 sm:p-8">
                        <h3 className="font-display text-lg font-semibold mb-5 text-ink">
                            Send a Direct Message
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                            <div
                                className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
                                aria-hidden="true"
                            >
                                <label htmlFor="website">Website</label>
                                <input
                                    type="text"
                                    id="website"
                                    name="website"
                                    value={honeypot}
                                    onChange={(e) => setHoneypot(e.target.value)}
                                    tabIndex={-1}
                                    autoComplete="off"
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-1.5 block text-xs font-medium text-ink-muted"
                                    >
                                        Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        aria-invalid={Boolean(fieldErrors.name)}
                                        aria-describedby={fieldErrors.name ? "name-error" : undefined}
                                        className="input-control"
                                        placeholder="Your name"
                                    />
                                    {fieldErrors.name && (
                                        <p id="name-error" className="mt-1.5 text-xs text-red-300">
                                            {fieldErrors.name}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1.5 block text-xs font-medium text-ink-muted"
                                    >
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        aria-invalid={Boolean(fieldErrors.email)}
                                        aria-describedby={fieldErrors.email ? "email-error" : undefined}
                                        className="input-control"
                                        placeholder="you@example.com"
                                    />
                                    {fieldErrors.email && (
                                        <p id="email-error" className="mt-1.5 text-xs text-red-300">
                                            {fieldErrors.email}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="subject"
                                    className="mb-1.5 block text-xs font-medium text-ink-muted"
                                >
                                    Subject *
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    aria-invalid={Boolean(fieldErrors.subject)}
                                    aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
                                    className="input-control"
                                    placeholder="Role opportunity, project, or collaboration"
                                />
                                {fieldErrors.subject && (
                                    <p id="subject-error" className="mt-1.5 text-xs text-red-300">
                                        {fieldErrors.subject}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-1.5 block text-xs font-medium text-ink-muted"
                                >
                                    Message *
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    aria-invalid={Boolean(fieldErrors.message)}
                                    aria-describedby={fieldErrors.message ? "message-error" : undefined}
                                    className="input-control resize-none"
                                    placeholder="Share context about the role, dataset, or system you are working on."
                                />
                                {fieldErrors.message && (
                                    <p id="message-error" className="mt-1.5 text-xs text-red-300">
                                        {fieldErrors.message}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`btn btn-accent w-full ${
                                    isSubmitting ? "cursor-not-allowed opacity-70" : ""
                                }`}
                            >
                                <Send size={15} />
                                <span>{isSubmitting ? "Sending…" : "Send Message"}</span>
                            </button>

                            <p className="text-center text-xs text-ink-subtle pt-1">
                                Prefer your own email app?{" "}
                                <a
                                    href={mailtoHref}
                                    className="text-accent underline underline-offset-2 hover:text-accent-hover transition-colors"
                                >
                                    Compose email directly
                                </a>
                            </p>
                        </form>
                    </div>
                </div>

                {notification.show && (
                    <div
                        role="status"
                        className={`fixed bottom-5 left-4 right-4 sm:left-auto sm:right-6 z-50 sm:max-w-md rounded-md border p-4 ${
                            notification.type === "success"
                                ? "border-accent/50 bg-secondary text-ink"
                                : "border-red-400/50 bg-red-950 text-ink"
                        }`}
                    >
                        <div className="flex items-start gap-3">
                            {notification.type === "success" ? (
                                <CheckCircle size={18} className="text-accent shrink-0 mt-0.5" />
                            ) : (
                                <AlertCircle size={18} className="text-red-300 shrink-0 mt-0.5" />
                            )}
                            <p className="flex-1 text-xs sm:text-sm font-medium">{notification.message}</p>
                            <button
                                type="button"
                                onClick={() =>
                                    setNotification({ show: false, type: "success", message: "" })
                                }
                                className="text-ink-muted hover:text-ink p-1"
                                aria-label="Dismiss notification"
                            >
                                <X size={15} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Contact;
