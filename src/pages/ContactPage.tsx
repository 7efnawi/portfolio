import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { portfolioData, safeAssetUrl } from "@/lib/portfolio-data";
import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RoundedButton } from "@/components/motion/RoundedButton";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  MessageCircle,
  Mail,
  Loader2,
} from "lucide-react";

interface FormState {
  name: string;
  email: string;
  organization: string;
  services: string;
  message: string;
}

type DeliveryChannel = "email" | "whatsapp";
type DeliveryStatus = "idle" | "sending" | "sent" | "error";

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  organization: "",
  services: "",
  message: "",
};

const ContactPage = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [honeypot, setHoneypot] = useState("");
  const [channel, setChannel] = useState<DeliveryChannel>("whatsapp");
  const [status, setStatus] = useState<DeliveryStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const emailInfo = portfolioData.contact.contactInfo.find(
    (c) => c.title.toLowerCase() === "email"
  );
  const phoneInfo = portfolioData.contact.contactInfo.find(
    (c) => c.title.toLowerCase() === "phone"
  );
  const targetEmail = emailInfo?.value || "7efnaw.ii@gmail.com";

  const buildMessageTemplate = (data: FormState) => {
    const lines = [
      `Hello Yousef,`,
      ``,
      `My name is ${data.name.trim()}.`,
      `Email: ${data.email.trim()}`,
    ];
    if (data.organization.trim()) {
      lines.push(`Organization: ${data.organization.trim()}`);
    }
    if (data.services.trim()) {
      lines.push(`Interested in: ${data.services.trim()}`);
    }
    lines.push(``, `Message:`, data.message.trim());
    return lines.join("\n");
  };

  const formattedMessage = buildMessageTemplate(form);

  const whatsappHref = `https://wa.me/201017906167?text=${encodeURIComponent(
    formattedMessage
  )}`;

  const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name.trim() || "Visitor"}${
      form.organization.trim() ? ` (${form.organization.trim()})` : ""
    }`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== "idle") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const sendViaBackgroundEmail = async () => {
    setStatus("sending");
    setErrorMessage("");

    // Honeypot bot guard
    if (honeypot.trim().length > 0) {
      setStatus("sent");
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      organization: form.organization.trim(),
      services: form.services.trim(),
      message: form.message.trim(),
      _honey: honeypot,
    };

    try {
      // 1. Try our Vercel Edge endpoint (uses Resend automatically if RESEND_API_KEY is configured)
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (apiRes.ok) {
        setStatus("sent");
        toast({
          title: "Email sent directly to Yousef!",
          description: "Thanks for reaching out — I'll reply to you shortly.",
        });
        return;
      }

      // If API endpoint isn't configured (501) or running under vite dev (404), fall back silently to FormSubmit.co
      if (apiRes.status !== 501 && apiRes.status !== 404) {
        throw new Error("Primary email endpoint returned an error.");
      }
    } catch {
      // Network/local dev error — proceed smoothly to FormSubmit.co fallback
    }

    try {
      // 2. Zero-config silent background email via FormSubmit.co
      const fsRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            organization: payload.organization || "N/A",
            services: payload.services || "General Inquiry",
            message: payload.message,
            _subject: `Portfolio Inquiry from ${payload.name}${
              payload.organization ? ` (${payload.organization})` : ""
            }`,
            _replyto: payload.email,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      const fsData = (await fsRes.json().catch(() => ({}))) as {
        success?: string | boolean;
        message?: string;
      };

      if (fsRes.ok && (fsData.success === true || fsData.success === "true")) {
        setStatus("sent");
        toast({
          title: "Email sent directly to Yousef!",
          description: "Thanks for reaching out — I'll reply to you shortly.",
        });
        return;
      }

      throw new Error(fsData.message || "Email service unavailable.");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Could not deliver email automatically right now."
      );
      toast({
        title: "Automatic email couldn't complete",
        description:
          "Use the instant WhatsApp or Email Client buttons right below.",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) nextErrors.message = "Please enter your message.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    if (channel === "whatsapp") {
      setStatus("sent");
      window.open(whatsappHref, "_blank", "noopener,noreferrer");
      toast({
        title: "Opening WhatsApp chat!",
        description:
          "Your message template is pre-filled — just press Send in WhatsApp.",
      });
      return;
    }

    await sendViaBackgroundEmail();
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setHoneypot("");
    setStatus("idle");
    setErrorMessage("");
    setErrors({});
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      toast({
        title: "Message copied!",
        description: "Paste it anywhere to send to Yousef.",
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Could not copy automatically",
        description: "Please select and copy the message text below.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#1C1D20] text-white relative">
      <Navbar theme="dark" />

      <main className="pt-[clamp(8rem,18vh,13rem)] pb-[clamp(5rem,12vh,9rem)]">
        <div className="editorial-container">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 md:mb-24">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
              className="lg:col-span-9 text-[clamp(2.6rem,6vw,5.6rem)] leading-[1.06] font-normal tracking-[-0.025em]"
            >
              {portfolioData.editorial.contactHeadline}
            </motion.h1>

            <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start gap-6">
              <img
                src={safeAssetUrl(portfolioData.hero.image)}
                alt={portfolioData.name}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover object-[center_22%]"
              />
              <ArrowDownRight
                aria-hidden="true"
                className="w-6 h-6 text-white/75 stroke-[1.5]"
              />
            </div>
          </div>

          {/* 2-Column Form + Contact Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
            {/* Left Form */}
            <form onSubmit={handleSubmit} noValidate className="lg:col-span-8">
              {/* Hidden anti-spam honeypot */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="sr-only"
              />

              {/* Preferred Delivery Channel Selector */}
              <div className="mb-10 flex flex-wrap items-center gap-3">
                <span className="micro-label text-white mr-2">Send via</span>
                <button
                  type="button"
                  onClick={() => {
                    setChannel("whatsapp");
                    setStatus("idle");
                  }}
                  aria-pressed={channel === "whatsapp"}
                  className={`inline-flex items-center gap-2 px-5 min-h-[44px] py-2.5 rounded-full text-sm border transition-colors duration-300 ${
                    channel === "whatsapp"
                      ? "bg-[#455CE9] border-[#455CE9] text-white"
                      : "bg-transparent border-white/20 text-white/75 hover:border-white/50 hover:text-white"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp — Instant</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChannel("email");
                    setStatus("idle");
                  }}
                  aria-pressed={channel === "email"}
                  className={`inline-flex items-center gap-2 px-5 min-h-[44px] py-2.5 rounded-full text-sm border transition-colors duration-300 ${
                    channel === "email"
                      ? "bg-[#455CE9] border-[#455CE9] text-white"
                      : "bg-transparent border-white/20 text-white/75 hover:border-white/50 hover:text-white"
                  }`}
                >
                  <Mail className="w-4 h-4" />
                  <span>Email — Direct</span>
                </button>
              </div>

              {[
                {
                  index: "01",
                  field: "name" as const,
                  label: "What's your name?",
                  placeholder: "Ahmed Hassan *",
                  type: "text",
                  ref: nameRef,
                },
                {
                  index: "02",
                  field: "email" as const,
                  label: "What's your email?",
                  placeholder: "ahmed@company.com *",
                  type: "email",
                  ref: emailRef,
                },
                {
                  index: "03",
                  field: "organization" as const,
                  label: "What's the name of your organization?",
                  placeholder: "Company or team name",
                  type: "text",
                  ref: undefined,
                },
                {
                  index: "04",
                  field: "services" as const,
                  label: "What services are you looking for?",
                  placeholder: "ETL Pipelines, PySpark, dbt, Power BI...",
                  type: "text",
                  ref: undefined,
                },
              ].map((item) => {
                const value = form[item.field];
                const error = errors[item.field];
                return (
                  <div
                    key={item.field}
                    className="py-8 border-t border-white/15 flex gap-6 sm:gap-10"
                  >
                    <span className="micro-label text-white pt-1.5 w-6 shrink-0">
                      {item.index}
                    </span>
                    <div className="flex-1">
                      <label
                        htmlFor={`contact-${item.field}`}
                        className={`block text-lg md:text-xl font-normal mb-3 transition-opacity ${
                          value ? "opacity-55" : "opacity-100"
                        }`}
                      >
                        {item.label}
                      </label>
                      <input
                        ref={item.ref}
                        id={`contact-${item.field}`}
                        type={item.type}
                        value={value}
                        onChange={(e) => handleChange(item.field, e.target.value)}
                        placeholder={item.placeholder}
                        className="w-full bg-transparent text-white text-base md:text-lg placeholder:text-white/30 focus:outline-none min-h-[44px] py-2.5"
                      />
                      {error && (
                        <p className="mt-2 text-sm text-[#ff6b6b]">{error}</p>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* 05 Message Textarea */}
              <div className="py-8 border-t border-white/15 flex gap-6 sm:gap-10">
                <span className="micro-label text-white pt-1.5 w-6 shrink-0">
                  05
                </span>
                <div className="flex-1">
                  <label
                    htmlFor="contact-message"
                    className={`block text-lg md:text-xl font-normal mb-3 transition-opacity ${
                      form.message ? "opacity-55" : "opacity-100"
                    }`}
                  >
                    Your message
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Hello Yousef, I'd love to discuss ... *"
                    className="w-full bg-transparent text-white text-base md:text-lg placeholder:text-white/30 focus:outline-none resize-none py-1"
                  />
                  {errors.message && (
                    <p className="mt-2 text-sm text-[#ff6b6b]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Bottom Divider + Overlapping Circular Blue Submit */}
              <div className="relative pt-14 pb-10 border-t border-white/15">
                <div className="sm:absolute sm:right-[10%] sm:-top-[84px] flex justify-start">
                  <RoundedButton
                    type="submit"
                    variant="round"
                    theme="blue"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      "Send it!"
                    )}
                  </RoundedButton>
                </div>
              </div>

              {/* Delivery Confirmation Panel */}
              {status === "sent" && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-6 md:p-8 rounded-2xl border border-white/15 bg-white/5 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#24C958] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-lg font-normal text-white">
                        {channel === "email"
                          ? "Email sent directly to Yousef!"
                          : "WhatsApp opened with your message ready — just hit Send!"}
                      </p>
                      <p className="text-sm text-white/65 mt-1">
                        {channel === "email"
                          ? `Delivered to ${targetEmail}. You can also follow up instantly on WhatsApp.`
                          : "If your browser blocked the popup, use the buttons below or copy the message."}
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 rounded-xl bg-black/30 border border-white/10 text-xs sm:text-sm text-white/85 whitespace-pre-wrap font-mono leading-relaxed">
                    {formattedMessage}
                  </pre>

                  <div className="flex flex-wrap gap-3">
                    {channel === "email" ? (
                      <>
                        <RoundedButton
                          variant="pill"
                          theme="blue"
                          size="sm"
                          onClick={handleReset}
                        >
                          Send another message
                        </RoundedButton>
                        <RoundedButton
                          variant="pill"
                          theme="dark"
                          size="sm"
                          href={whatsappHref}
                          external
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Also ping on WhatsApp</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </RoundedButton>
                      </>
                    ) : (
                      <>
                        <RoundedButton
                          variant="pill"
                          theme="blue"
                          size="sm"
                          href={whatsappHref}
                          external
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Open WhatsApp Chat</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </RoundedButton>
                        <RoundedButton
                          variant="pill"
                          theme="dark"
                          size="sm"
                          href={mailtoHref}
                        >
                          <Mail className="w-4 h-4" />
                          <span>Open Email Client</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </RoundedButton>
                        <RoundedButton
                          variant="pill"
                          theme="dark"
                          size="sm"
                          onClick={handleCopy}
                        >
                          {copied ? (
                            <Check className="w-4 h-4 text-[#24C958]" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                          <span>{copied ? "Copied!" : "Copy Message"}</span>
                        </RoundedButton>
                      </>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Error Fallback Panel */}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-6 md:p-8 rounded-2xl border border-[#ff6b6b]/40 bg-[#ff6b6b]/10 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-[#ff6b6b] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-lg font-normal text-white">
                        Couldn&apos;t send email automatically
                      </p>
                      <p className="text-sm text-white/75 mt-1">
                        {errorMessage} You can send your exact message below in one click:
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <RoundedButton
                      variant="pill"
                      theme="blue"
                      size="sm"
                      href={whatsappHref}
                      external
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </RoundedButton>
                    <RoundedButton
                      variant="pill"
                      theme="dark"
                      size="sm"
                      href={mailtoHref}
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open Email Client</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </RoundedButton>
                    <RoundedButton
                      variant="pill"
                      theme="dark"
                      size="sm"
                      onClick={handleCopy}
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-[#24C958]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                      <span>{copied ? "Copied!" : "Copy Message"}</span>
                    </RoundedButton>
                  </div>
                </motion.div>
              )}
            </form>

            {/* Right Sidebar Details */}
            <aside className="lg:col-span-4 space-y-12 lg:pt-8">
              <div>
                <p className="micro-label text-white mb-4">Contact details</p>
                <div className="flex flex-col items-start gap-1 text-base">
                  {emailInfo && (
                    <a
                      href={emailInfo.link}
                      className="editorial-link text-white min-h-[44px] py-1.5"
                    >
                      {emailInfo.value}
                    </a>
                  )}
                  {phoneInfo && (
                    <a
                      href={phoneInfo.link}
                      className="editorial-link text-white min-h-[44px] py-1.5"
                    >
                      {phoneInfo.value}
                    </a>
                  )}
                  <a
                    href={portfolioData.editorial.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-white gap-1 min-h-[44px] py-1.5"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div>
                <p className="micro-label text-white mb-4">Details</p>
                <div className="space-y-1.5 text-base text-white/85">
                  <p>{portfolioData.name}</p>
                  <p>
                    {portfolioData.editorial.roleLine1}{" "}
                    {portfolioData.editorial.roleLine2}
                  </p>
                  <p>{portfolioData.editorial.locationLine2}</p>
                </div>
              </div>

              <div>
                <p className="micro-label text-white mb-4">Socials</p>
                <div className="flex flex-col items-start gap-1 text-base">
                  {portfolioData.contact.socialLinks.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-white min-h-[44px] py-1.5"
                    >
                      {social.platform}
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <SiteFooter compact />
    </div>
  );
};

export default ContactPage;
