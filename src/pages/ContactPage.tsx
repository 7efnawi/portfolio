import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData, safeAssetUrl } from "@/lib/portfolio-data";
import { Navbar } from "@/components/layout/Navbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RoundedButton } from "@/components/motion/RoundedButton";
import { useToast } from "@/hooks/use-toast";
import { ArrowDownRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  organization: string;
  services: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  organization: "",
  services: "",
  message: "",
};

const ContactPage = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const emailInfo = portfolioData.contact.contactInfo.find(
    (c) => c.title.toLowerCase() === "email"
  );
  const phoneInfo = portfolioData.contact.contactInfo.find(
    (c) => c.title.toLowerCase() === "phone"
  );

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) nextErrors.message = "Please enter your message.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
    toast({
      title: "Message ready to send!",
      description: "Choose Email or WhatsApp below to deliver it instantly.",
    });
  };

  const mailtoHref = `mailto:${emailInfo?.value || "7efnaw.ii@gmail.com"}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nOrganization: ${form.organization || "N/A"}\nServices: ${form.services || "N/A"}\n\n${form.message}`
  )}`;

  const whatsappHref = `https://wa.me/201017906167?text=${encodeURIComponent(
    `Hello Yousef! I'm ${form.name} (${form.email}).\n${form.services ? `Interested in: ${form.services}\n` : ""}\n${form.message}`
  )}`;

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
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover object-top"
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
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-8"
            >
              {[
                {
                  index: "01",
                  field: "name" as const,
                  label: "What's your name?",
                  placeholder: "Ahmed Hassan *",
                  type: "text",
                },
                {
                  index: "02",
                  field: "email" as const,
                  label: "What's your email?",
                  placeholder: "ahmed@company.com *",
                  type: "email",
                },
                {
                  index: "03",
                  field: "organization" as const,
                  label: "What's the name of your organization?",
                  placeholder: "Company or team name",
                  type: "text",
                },
                {
                  index: "04",
                  field: "services" as const,
                  label: "What services are you looking for?",
                  placeholder: "ETL Pipelines, SQL Modeling, Power BI...",
                  type: "text",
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
                        id={`contact-${item.field}`}
                        type={item.type}
                        value={value}
                        onChange={(e) => handleChange(item.field, e.target.value)}
                        placeholder={item.placeholder}
                        className="w-full bg-transparent text-white text-base md:text-lg placeholder:text-white/30 focus:outline-none py-1"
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
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Hello Yousef, can you help me with ... *"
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
                  >
                    Send it!
                  </RoundedButton>
                </div>
              </div>

              {/* Instant Delivery Panel after validation */}
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-6 md:p-8 rounded-2xl border border-white/15 bg-white/5 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#24C958] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-lg font-normal text-white">
                        Thanks, {form.name}! Your message is pre-filled and ready.
                      </p>
                      <p className="text-sm text-white/65 mt-1">
                        Send it directly via your preferred channel with zero delay:
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <RoundedButton
                      variant="pill"
                      theme="blue"
                      size="sm"
                      href={mailtoHref}
                    >
                      <span>Open in Email</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </RoundedButton>
                    <RoundedButton
                      variant="pill"
                      theme="dark"
                      size="sm"
                      href={whatsappHref}
                      external
                    >
                      <span>Send via WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </RoundedButton>
                  </div>
                </motion.div>
              )}
            </form>

            {/* Right Sidebar Details */}
            <aside className="lg:col-span-4 space-y-12 lg:pt-8">
              <div>
                <p className="micro-label text-white mb-4">Contact details</p>
                <div className="flex flex-col items-start gap-2.5 text-base">
                  {emailInfo && (
                    <a
                      href={emailInfo.link}
                      className="editorial-link text-white"
                    >
                      {emailInfo.value}
                    </a>
                  )}
                  {phoneInfo && (
                    <a
                      href={phoneInfo.link}
                      className="editorial-link text-white"
                    >
                      {phoneInfo.value}
                    </a>
                  )}
                  <a
                    href={portfolioData.editorial.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-white gap-1"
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
                <div className="flex flex-col items-start gap-2.5 text-base">
                  {portfolioData.contact.socialLinks.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-white"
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
