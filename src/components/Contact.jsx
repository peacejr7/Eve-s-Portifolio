import contactImg from '../assets/contact.png'
import { Mail, Phone, MapPin, Copy, Check } from 'lucide-react'
import { useState } from 'react'

const Contact = ({ darkMode }) => {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('umutangampundue@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="contact"
      style={{
        backgroundColor: darkMode ? '#111827' : '#f9fafb',
      }}
      className="py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          className="text-center mb-8 sm:mb-10 md:mb-12"
          data-aos="fade-up"
        >
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3"
            style={{
              color: darkMode ? 'white' : '#1f2937',
            }}
          >
            Get In{' '}
            <span
              style={{
                background: 'linear-gradient(to right, #0ea5e9, #06b6d4)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Touch
            </span>
          </h2>

          <p
            className="text-base sm:text-lg md:text-xl"
            style={{
              color: darkMode ? '#d1d5db' : '#6b7280',
            }}
          >
            Let's discuss your project
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Side - Image (rounded, smaller) */}
          <div
            data-aos="fade-right"
            className="flex justify-center order-1"
          >
            <div className="w-full max-w-[280px] sm:max-w-[320px] md:max-w-[350px]">
              <img
                src={contactImg}
                alt="Contact"
                className="w-full h-auto object-contain rounded-2xl"
              />
            </div>
          </div>

          {/* Right Side - Contact Info */}
          <div
            data-aos="fade-left"
            className="order-2"
          >
            <div className="space-y-6">
              <div>
                <h3 className={`text-xl font-semibold mb-4 text-center md:text-left ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  Contact Information
                </h3>
                
                <div className="space-y-4">
                  {/* Email with Copy Button */}
                  <div className={`flex items-center gap-4 p-3 rounded-xl ${darkMode ? 'bg-gray-800/50' : 'bg-white shadow-sm'}`}>
                    <div className="bg-gradient-to-r from-sky-500 to-cyan-500 p-2.5 rounded-full">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Email</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        umutangampundue@gmail.com
                      </p>
                    </div>
                    <button
                      onClick={copyEmail}
                      className={`p-2 rounded-lg transition-all hover:scale-105 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                      title="Copy email"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-sky-500" />}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className={`flex items-center gap-4 p-3 rounded-xl ${darkMode ? 'bg-gray-800/50' : 'bg-white shadow-sm'}`}>
                    <div className="bg-gradient-to-r from-sky-500 to-cyan-500 p-2.5 rounded-full">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Phone</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        +250 784 500 853
                      </p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className={`flex items-center gap-4 p-3 rounded-xl ${darkMode ? 'bg-gray-800/50' : 'bg-white shadow-sm'}`}>
                    <div className="bg-gradient-to-r from-sky-500 to-cyan-500 p-2.5 rounded-full">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Location</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        Kigali, Rwanda
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Instructions */}
              <div className={`text-center md:text-left p-4 rounded-lg ${darkMode ? 'bg-gray-800/30' : 'bg-sky-50'}`}>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  📧 <span className="font-semibold">How to reach me:</span>
                </p>
                <p className={`text-xs mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  1. Click the <span className="text-sky-500">📋 copy icon</span> next to my email<br />
                  2. Open your email app (Gmail, Outlook, etc.)<br />
                  3. Paste my email and send me a message!
                </p>
              </div>

              {/* Call to action button */}
              <button
                onClick={() => window.location.href = 'mailto:umutangampundue@gmail.com'}
                className="w-full py-3 text-white font-semibold rounded-lg text-sm hover:shadow-lg hover:shadow-sky-500/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(to right, #0ea5e9, #06b6d4)',
                }}
              >
                <Mail className="w-4 h-4" />
                Open Email App
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact