"use client"

import { FaWhatsapp } from "react-icons/fa"
import { useState } from "react"
import {
  Download,
  Phone,
  Linkedin,
  Twitter,
  Instagram,
  Truck,
  Ship,
  FileCheck,
  Warehouse,
  Shield,
  Plane,
  Mail,
  ChevronRight,
  Calendar,
  Globe,
} from "lucide-react"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export default function BusinessCard() {
  const [isDownloading, setIsDownloading] = useState(false)
  const [activeTab, setActiveTab] = useState("services")

  const contactInfo = {
    name: "PLS Logistics",
    title: "Logistics Solutions Provider",
    company: "PLS Logistics",
    subtitle: "Reliable, Tech-Driven Logistics Solutions",
    addresses: [
      "Business Centre, Sharjah Publishing City Free Zone, Sharjah, United Arab Emirates",
      "Krishna Kunj, 202, Lal Bahadur Shastri Marg, Sarvodaya Hospital, Gandhi Nagar Society, Ghatkopar (West), Mumbai - 400086",
    ],
    phone: "+91 8898970142",
    email: "info@plslogistics.in",
    website: "https://plslogistics.in", // Placeholder website
    social: {
      linkedin: "https://linkedin.com/company/plslogistics",
      twitter: "https://twitter.com/plslogistics",
      instagram: "https://instagram.com/plslogistics",
      whatsapp: "https://wa.me/918898970142",
    },
  }

  const services = [
    {
      icon: <Truck className="w-5 h-5" />,
      name: "Road Transport",
      description: "Reliable ground transportation services",
    },
    {
      icon: <Ship className="w-5 h-5" />,
      name: "Sea Freight",
      description: "Ocean cargo and container shipping",
    },
    {
      icon: <FileCheck className="w-5 h-5" />,
      name: "Customs Clearance",
      description: "Expert customs and documentation",
    },
    { icon: <Warehouse className="w-5 h-5" />, name: "Warehousing", description: "Secure storage and distribution" },
    { icon: <Shield className="w-5 h-5" />, name: "Marine Insurance", description: "Comprehensive cargo protection" },
    {
      icon: <Globe className="w-5 h-5" />,
      name: "International Courier",
      description: "Global express delivery services",
    },
    {
      icon: <Plane className="w-5 h-5" />,
      name: "Air Freight",
      description: "Fast air cargo solutions",
    },
  ]

  const downloadVCard = () => {
    setIsDownloading(true)

    // Create vCard content
    const vCardContent = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${contactInfo.name}`,
      `ORG:${contactInfo.company}`,
      `TEL;TYPE=CELL:${contactInfo.phone}`,
      `EMAIL:${contactInfo.email}`,
      `URL:${contactInfo.website}`,
      `ADR;TYPE=WORK:;;${contactInfo.addresses[0]};;;;`,
      "END:VCARD",
    ].join("\n")

    // Create a Blob with the vCard content
    const blob = new Blob([vCardContent], { type: "text/vcard" })
    const url = URL.createObjectURL(blob)

    // Create a temporary link and trigger download
    const link = document.createElement("a")
    link.href = url
    link.download = `${contactInfo.name.replace(/\s+/g, "_")}.vcf`
    document.body.appendChild(link)
    link.click()

    // Clean up
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    setTimeout(() => setIsDownloading(false), 1000)
  }

  return (
    <main
      className={`flex min-h-screen items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-blue-900 to-black ${inter.className}`}
    >
      <div className="relative w-full max-w-md">
        {/* Background decorative elements */}
        <div className="absolute -z-10 top-20 left-0 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -z-10 top-10 right-0 w-72 h-72 bg-blue-700 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute -z-10 bottom-20 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>

        {/* Card */}
        <div className="backdrop-blur-sm bg-black/70 border border-blue-500/20 rounded-3xl shadow-xl overflow-visible transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
          {/* Header with profile */}
          <div className="relative h-48 bg-gradient-to-r from-blue-900 to-black overflow-visible">
            <div className="absolute inset-0 bg-pattern opacity-10"></div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/80 to-transparent"></div>

            {/* Logo Container - No background, just the logo */}
            <div className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 z-10">
              <div className="w-64 h-40 flex items-center justify-center p-4">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp_Image_2024-12-05_at_12.11.04_25be00fc-removebg-preview%20%281%29-OcnuWrzqQkFgssRz60S3EJe5cSka3v.png"
                  alt="PLS Logistics Logo"
                  className="max-w-full max-h-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>

          {/* Name and title - more space below logo */}
          <div className="pt-32 px-6 text-center">
            <h1 className="text-3xl font-bold text-white mb-1">{contactInfo.name}</h1>
            <h2 className="text-lg text-blue-400 font-medium mb-1">{contactInfo.title}</h2>
            <p className="text-sm text-gray-400 mb-4">{contactInfo.subtitle}</p>
          </div>

          {/* Quick contact buttons */}
          <div className="flex justify-center gap-3 px-6 mb-6">
            {/* Phone */}
            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-blue-200 transition-all duration-300 hover:bg-blue-600 hover:text-white hover:scale-110"
            >
              <Phone className="w-5 h-5" />
            </a>
            {/* WhatsApp */}
            <a
              href={contactInfo.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-white transition-all duration-300 hover:bg-green-700 hover:scale-110"
            >
              <FaWhatsapp className="w-5 h-5" />
            </a>
            {/* Email */}
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-blue-200 transition-all duration-300 hover:bg-blue-600 hover:text-white hover:scale-110"
            >
              <Mail className="w-5 h-5" />
            </a>
            {/* Download VCard */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                downloadVCard()
              }}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-blue-200 transition-all duration-300 hover:bg-blue-600 hover:text-white hover:scale-110"
            >
              <Download className="w-5 h-5" />
            </a>
          </div>

          {/* Tab navigation */}
          <div className="flex border-b border-gray-800">
            <button
              className={`flex-1 py-3 text-center font-medium text-sm transition-all ${activeTab === "services" ? "text-blue-400 border-b-2 border-blue-500" : "text-gray-400 hover:text-gray-300"}`}
              onClick={() => setActiveTab("services")}
            >
              Services
            </button>
            <button
              className={`flex-1 py-3 text-center font-medium text-sm transition-all ${activeTab === "about" ? "text-blue-400 border-b-2 border-blue-500" : "text-gray-400 hover:text-gray-300"}`}
              onClick={() => setActiveTab("about")}
            >
              About
            </button>
            <button
              className={`flex-1 py-3 text-center font-medium text-sm transition-all ${activeTab === "connect" ? "text-blue-400 border-b-2 border-blue-500" : "text-gray-400 hover:text-gray-300"}`}
              onClick={() => setActiveTab("connect")}
            >
              Connect
            </button>
          </div>

          {/* Tab content */}
          <div className="p-6">
            {/* Services Tab */}
            {activeTab === "services" && (
              <div className="animate-fadeIn">
                <div className="grid grid-cols-1 gap-3">
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-3 rounded-xl bg-gray-900 border border-blue-900/50 hover:border-blue-500/50 transition-all duration-200"
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-900/50 text-blue-300 flex-shrink-0">
                        {service.icon}
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{service.name}</h4>
                        <p className="text-sm text-gray-400">{service.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* About Tab */}
            {activeTab === "about" && (
              <div className="animate-fadeIn text-gray-300">
                <div className="bg-gradient-to-r from-blue-900/50 to-black p-4 rounded-xl border border-blue-500/30 mb-4">
                  <p className="text-blue-300 font-medium text-center italic">"Delivering Excellence in Every Mile"</p>
                </div>

                <p className="text-gray-300 mb-4">
                  PLS Logistics delivers reliable, tech-driven logistics solutions—from transportation to supply chain
                  management—tailored to your needs, with a focus on speed, transparency, and customer satisfaction.
                </p>

                <div className="bg-blue-800 text-white p-4 rounded-xl text-center mb-4">
                  <p className="font-bold">YOUR CARGO, OUR COMMITMENT.</p>
                </div>

                <p className="text-gray-300 mb-4">
                  We leverage cutting-edge technology and industry expertise to provide seamless logistics solutions
                  that drive your business forward. From local deliveries to international shipping, we ensure your
                  goods reach their destination safely and on time.
                </p>

                <div className="mt-4 pt-4 border-t border-gray-800">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">OUR LOCATIONS</h3>
                  {contactInfo.addresses.map((address, index) => (
                    <p key={index} className="text-sm text-gray-300 mb-2">
                      📍 {address}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Connect Tab */}
            {activeTab === "connect" && (
              <div className="animate-fadeIn">
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center justify-between p-4 mb-3 rounded-xl bg-gray-900 border border-blue-900/50 hover:border-blue-500/50 transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-900/50 text-blue-300 flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Call Now</h4>
                      <p className="text-sm text-gray-400">{contactInfo.phone}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                </a>

                <a
                  href={contactInfo.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 mb-3 rounded-xl bg-gray-900 border border-blue-900/50 hover:border-blue-500/50 transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-900/50 text-blue-300 flex-shrink-0">
                      <FaWhatsapp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white">WhatsApp</h4>
                      <p className="text-sm text-gray-400">Chat on WhatsApp</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                </a>

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center justify-between p-4 mb-3 rounded-xl bg-gray-900 border border-blue-900/50 hover:border-blue-500/50 transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-900/50 text-blue-300 flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Email Us</h4>
                      <p className="text-sm text-gray-400">{contactInfo.email}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                </a>

                <a
                  href="#"
                  className="flex items-center justify-between p-4 mb-3 rounded-xl bg-gray-900 border border-blue-900/50 hover:border-blue-500/50 transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-900/50 text-blue-300 flex-shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white">Schedule Pickup</h4>
                      <p className="text-sm text-gray-400">Book a logistics consultation</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                </a>

                <div className="mt-6">
                  <h3 className="text-sm font-medium text-gray-400 mb-3">SOCIAL PROFILES</h3>
                  <div className="flex gap-3">
                    <a
                      href={contactInfo.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex flex-col items-center p-3 rounded-xl bg-gray-900 border border-blue-900/50 hover:border-blue-500/50 transition-all duration-200"
                    >
                      <Linkedin className="w-6 h-6 text-blue-400 mb-1" />
                      <span className="text-xs text-gray-400">LinkedIn</span>
                    </a>
                    <a
                      href={contactInfo.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex flex-col items-center p-3 rounded-xl bg-gray-900 border border-blue-900/50 hover:border-blue-500/50 transition-all duration-200"
                    >
                      <Twitter className="w-6 h-6 text-blue-400 mb-1" />
                      <span className="text-xs text-gray-400">Twitter</span>
                    </a>
                    <a
                      href={contactInfo.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex flex-col items-center p-3 rounded-xl bg-gray-900 border border-blue-900/50 hover:border-blue-500/50 transition-all duration-200"
                    >
                      <Instagram className="w-6 h-6 text-blue-400 mb-1" />
                      <span className="text-xs text-gray-400">Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gradient-to-r from-blue-900 to-black text-white text-center">
            <p className="text-sm font-medium">Your trusted logistics partner worldwide</p>
          </div>
        </div>
      </div>
    </main>
  )
}
