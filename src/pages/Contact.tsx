"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { useTheme } from "../hooks/useTheme"
import { Sidebar } from "../components/SideBar"

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

const contactInfo = [
  {
    id : 1,
    title: "Email",
    value: "hello@themeapp.com",
    link: "mailto:hello@themeapp.com",
  },
  {
    id: 2,
    title: "Phone",
    value: "+1 (555) 123-4567",
    link: "tel:+15551234567",
  },
  { 
    id: 3,
    title: "Address",
    value: "123 Theme Street, Design City, DC 12345",
    link: "#",
  },
]

export function Contact() {
  const { themeConfig } = useTheme()
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Form submitted:", formData)
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", subject: "", message: "" })
    setIsSubmitting(false)
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const mainContent = (
    <div className="space-y-16">
      <section className="text-center py-16">
        <h1
          className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 ${
            themeConfig.layout === "grid" ? "xl:text-7xl" : ""
          }`}
          style={{
            color: themeConfig.colors.text,
            fontFamily: themeConfig.fonts.primary,
          }}
        >
          Get In Touch
        </h1>
        <p
          className={`text-lg lg:text-xl max-w-2xl mx-auto px-4 leading-relaxed ${
            themeConfig.layout === "grid" ? "lg:text-2xl max-w-4xl" : ""
          }`}
          style={{
            color: themeConfig.colors.textSecondary,
            fontFamily: themeConfig.fonts.secondary,
          }}
        >
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </section>

      <div className={`grid gap-12 ${themeConfig.layout === "grid" ? "lg:grid-cols-1" : "lg:grid-cols-2"}`}>
        <div className="space-y-8">
          <h2
            className={`text-2xl md:text-3xl font-bold ${
              themeConfig.layout === "grid" ? "text-center lg:text-4xl" : ""
            }`}
            style={{
              color: themeConfig.colors.text,
              fontFamily: themeConfig.fonts.primary,
            }}
          >
            Contact Information
          </h2>
          <div className={`grid gap-6 ${themeConfig.layout === "grid" ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1"}`}>
            {contactInfo.map((info) => (
              <a
                key={info.id}
                href={info.link}
                className="flex items-start space-x-4 p-6 rounded-xl transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: themeConfig.colors.surface,
                  border: `1px solid ${themeConfig.colors.border}`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${themeConfig.colors.primary}15` }}
                >
                  <div className="w-6 h-6 rounded-full" style={{ backgroundColor: themeConfig.colors.primary }} />
                </div>
                <div className="min-w-0">
                  <h3
                    className="font-semibold mb-1 text-base"
                    style={{
                      color: themeConfig.colors.text,
                      fontFamily: themeConfig.fonts.secondary,
                    }}
                  >
                    {info.title}
                  </h3>
                  <p
                    className="text-sm break-words"
                    style={{
                      color: themeConfig.colors.textSecondary,
                      fontFamily: themeConfig.fonts.secondary,
                    }}
                  >
                    {info.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2
            className={`text-2xl md:text-3xl font-bold mb-8 ${
              themeConfig.layout === "grid" ? "text-center lg:text-4xl" : ""
            }`}
            style={{
              color: themeConfig.colors.text,
              fontFamily: themeConfig.fonts.primary,
            }}
          >
            Send us a Message
          </h2>
          <form
            onSubmit={handleSubmit}
            className="p-8 rounded-2xl space-y-6"
            style={{
              backgroundColor: themeConfig.colors.surface,
              border: `1px solid ${themeConfig.colors.border}`,
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: themeConfig.colors.text,
                    fontFamily: themeConfig.fonts.secondary,
                  }}
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2 text-base"
                  style={{
                    backgroundColor: themeConfig.colors.background,
                    borderColor: themeConfig.colors.border,
                    color: themeConfig.colors.text,
                    fontFamily: themeConfig.fonts.secondary,
                  }}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                  style={{
                    color: themeConfig.colors.text,
                    fontFamily: themeConfig.fonts.secondary,
                  }}
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2 text-base"
                  style={{
                    backgroundColor: themeConfig.colors.background,
                    borderColor: themeConfig.colors.border,
                    color: themeConfig.colors.text,
                    fontFamily: themeConfig.fonts.secondary,
                  }}
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium mb-2"
                style={{
                  color: themeConfig.colors.text,
                  fontFamily: themeConfig.fonts.secondary,
                }}
              >
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2 text-base"
                style={{
                  backgroundColor: themeConfig.colors.background,
                  borderColor: themeConfig.colors.border,
                  color: themeConfig.colors.text,
                  fontFamily: themeConfig.fonts.secondary,
                }}
                placeholder="What's this about?"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
                style={{
                  color: themeConfig.colors.text,
                  fontFamily: themeConfig.fonts.secondary,
                }}
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border transition-colors duration-200 focus:outline-none focus:ring-2 resize-none text-base"
                style={{
                  backgroundColor: themeConfig.colors.background,
                  borderColor: themeConfig.colors.border,
                  color: themeConfig.colors.text,
                  fontFamily: themeConfig.fonts.secondary,
                }}
                placeholder="Tell us more about your inquiry..."
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-lg font-semibold text-base transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: themeConfig.colors.primary,
                color: "white",
                fontFamily: themeConfig.fonts.secondary,
              }}
            >
              {isSubmitting ? (
                <>
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )

  if (themeConfig.layout === "sidebar") {
    return (
      <div className="flex">
        <Sidebar />
        <div className="flex-1 md:ml-64 p-6 lg:p-8 transition-all duration-300">{mainContent}</div>
      </div>
    )
  }

  return (
    <div className={`container mx-auto px-6 py-8 ${themeConfig.layout === "grid" ? "max-w-7xl" : "max-w-6xl"}`}>
      {mainContent}
    </div>
  )
}
