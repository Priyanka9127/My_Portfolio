import { AlertCircle, CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "priyankasimmi1309@gmail.com",
    href: "mailto:priyankasimmi1309@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9905163221",
    href: "tel:+919905163221",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bihar, India",
    href: "#",
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subject: formData.subject,
            message: formData.message,
          },
          publicKey
        );
      } else {
        const subject = encodeURIComponent(
          formData.subject || `Portfolio message from ${formData.name}`
        );
        const body = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\n${formData.message}`
        );
        window.location.href = `mailto:priyankasimmi1309@gmail.com?subject=${subject}&body=${body}`;
      }

      setSubmitStatus({
        type: "success",
        message: "Message sent successfully.",
      });
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      console.error("Contact form error:", error);
      setSubmitStatus({
        type: "error",
        message: "Failed to send message. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-[#111115] py-24 text-white md:py-28 font-sans">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Get In{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg">
            Have a project in mind or just want to chat? I&apos;d love to hear
            from you. Send me a message and I&apos;ll respond as soon as
            possible.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left Side: Contact Info */}
          <div className="space-y-8 lg:pr-8">
            <div className="space-y-4">
              <h3 className="text-3xl font-bold tracking-tight md:text-4xl">
                Let&apos;s{" "}
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                  Connect
                </span>
              </h3>
              <p className="text-base leading-relaxed text-slate-400 md:text-lg">
                I&apos;m always open to discussing opportunities, AI projects, and
                product-focused automation ideas.
              </p>
            </div>

            <div className="flex flex-col gap-6 pt-4">
              {contactInfo.map((item) => (
                <a key={item.label} href={item.href} className="group flex items-center gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#4a2b75] bg-[#22153b] text-[#c084fc] transition-transform group-hover:scale-105">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-slate-100">{item.label}</span>
                    <span className="text-sm text-slate-400">{item.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Side: Form Component */}
          <div className="rounded-[1.5rem] border border-slate-800 bg-[#0d0e15] p-6 shadow-2xl md:p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-slate-800 bg-[#161722] px-5 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
                />
                <input
                  type="email"
                  required
                  placeholder="Email *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-slate-800 bg-[#161722] px-5 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-800 bg-[#161722] px-5 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
                />
                <input
                  type="text"
                  required
                  placeholder="Subject *"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full rounded-xl border border-slate-800 bg-[#161722] px-5 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
                />
              </div>
              <textarea
                rows={6}
                required
                placeholder="Message *"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full resize-none rounded-xl border border-slate-800 bg-[#161722] px-5 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
              />

              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] via-[#9333ea] to-[#ec4899] py-4 text-base font-bold text-white shadow-lg transition-all hover:opacity-90 disabled:opacity-70"
              >
                {isLoading ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Send Message
                  </>
                )}
              </button>

              {submitStatus.type && (
                <div
                  className={`mt-4 flex items-start gap-2 rounded-xl border p-4 text-sm ${
                    submitStatus.type === "success"
                      ? "border-green-500/30 bg-green-500/10 text-green-300"
                      : "border-red-500/30 bg-red-500/10 text-red-300"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <p>{submitStatus.message}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};