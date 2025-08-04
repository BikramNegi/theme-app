"use client"

import { useTheme } from "../hooks/useTheme"
import { Sidebar } from "../components/SideBar"

const features = [
  {
    id: 1,
    title: "Expert Team",
    description: "Our talented team brings years of experience in creating exceptional user experiences.",
  },
  { id: 2,
    title: "Clear Vision",
    description: "We focus on delivering solutions that perfectly align with your business objectives.",
  },
  { id: 3,
    title: "Quality First",
    description: "Every project is crafted with attention to detail and commitment to excellence.",
  },
  { id: 4,
    title: "Passion Driven",
    description: "We love what we do and it shows in every aspect of our work and client relationships.",
  },
]

export function About() {
  const { themeConfig } = useTheme()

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
          About ThemeApp
        </h1>
        <p
          className={`text-lg lg:text-xl max-w-3xl mx-auto px-4 leading-relaxed ${
            themeConfig.layout === "grid" ? "lg:text-2xl max-w-4xl" : ""
          }`}
          style={{
            color: themeConfig.colors.textSecondary,
            fontFamily: themeConfig.fonts.secondary,
          }}
        >
          We're passionate about creating beautiful, functional, and user-friendly applications that adapt to your
          preferences and provide an exceptional experience across all devices.
        </p>
      </section>

      <section
        className="rounded-2xl p-8 lg:p-12"
        style={{
          backgroundColor: themeConfig.colors.surface,
          border: `1px solid ${themeConfig.colors.border}`,
        }}
      >
        <h2
          className={`text-2xl md:text-3xl font-bold mb-6 ${
            themeConfig.layout === "grid" ? "text-center lg:text-4xl" : ""
          }`}
          style={{
            color: themeConfig.colors.text,
            fontFamily: themeConfig.fonts.primary,
          }}
        >
          Our Story
        </h2>
        <div className="space-y-6">
          <p
            className="text-base lg:text-lg leading-relaxed"
            style={{
              color: themeConfig.colors.textSecondary,
              fontFamily: themeConfig.fonts.secondary,
            }}
          >
            ThemeApp was born from the idea that applications should adapt to users, not the other way around. We
            believe that personalization and flexibility are key to creating engaging digital experiences.
          </p>
          <p
            className="text-base lg:text-lg leading-relaxed"
            style={{
              color: themeConfig.colors.textSecondary,
              fontFamily: themeConfig.fonts.secondary,
            }}
          >
            Our multi-theme approach demonstrates how modern web applications can provide diverse visual experiences
            while maintaining functionality and performance across all platforms.
          </p>
        </div>
      </section>

      <section>
        <h2
          className={`text-2xl md:text-3xl font-bold mb-8 ${
            themeConfig.layout === "grid" ? "text-center lg:text-4xl" : ""
          }`}
          style={{
            color: themeConfig.colors.text,
            fontFamily: themeConfig.fonts.primary,
          }}
        >
          What Makes Us Different
        </h2>
        <div
          className={`grid gap-6 ${
            themeConfig.layout === "grid"
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4"
          }`}
        >
          {features.map((feature) => (
            <div
              key={feature.id}
              className="p-6 rounded-xl transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: themeConfig.colors.surface,
                border: `1px solid ${themeConfig.colors.border}`,
              }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: `${themeConfig.colors.primary}15` }}
              >
                <div className="w-6 h-6 rounded-full" style={{ backgroundColor: themeConfig.colors.primary }} />
              </div>
              <h3
                className="text-xl font-semibold mb-3"
                style={{
                  color: themeConfig.colors.text,
                  fontFamily: themeConfig.fonts.secondary,
                }}
              >
                {feature.title}
              </h3>
              <p
                className="text-base leading-relaxed"
                style={{
                  color: themeConfig.colors.textSecondary,
                  fontFamily: themeConfig.fonts.secondary,
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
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
