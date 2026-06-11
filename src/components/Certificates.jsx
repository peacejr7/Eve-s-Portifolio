import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import bachelors from '../assets/bachelors.png'
import capm from '../assets/capm.png'
import linkedin1 from '../assets/linkedin1.png'
import udemy1 from '../assets/udemy1.png'
import udemy2 from '../assets/udemy2.png'
import US1 from '../assets/US1.png'
import US2 from '../assets/US2.png'
import US3 from '../assets/US3.png'
import US4 from '../assets/US4.png'
import UR1 from '../assets/UR1.png'
import AC1 from '../assets/AC1.png'

// Certificate data - simplified without description and credentialId
const certificatesData = [
  {
    id: 1,
    title: "Bachelor's of Science with Honors in Estate Management and Valuation",
    issuer: "University of Rwanda/ College of Science and Technology",
    date: "2025",
    image: bachelors
  },
  {
    id: 2,
    title: "Certified Associate Project Management (CAPM)",
    issuer: "Instructing.com, llc",
    date: "2023",
    image: capm
  },
  {
    id: 3,
    title: "Real Estate Finance (for Beginners)",
    issuer: "Udemy",
    date: "2024",
    image: udemy2
  },
  {
    id: 4,
    title: "eLibraryUSA online Training",
    issuer: "eLibrary USA",
    date: "2025",
    image: US4
  },
  {
    id: 5,
    title: "Marketing Fundamentals",
    issuer: "Linkedin Learning",
    date: "2025",
    image: linkedin1
  },
  {
    id: 6,
    title: "Professional Development Program",
    issuer: "American Center of Fulbright Programs",
    date: "2025",
    image: US2
  },
  {
    id: 7,
    title: "Essential University Application Skills",
    issuer: "American Center of Fulbright Programs",
    date: "2025",
    image: US1
  },
  {
    id: 8,
    title: "Project Proposal Writing Program",
    issuer: "American Center of Fulbright Programs",
    date: "2025",
    image: US3
  },
  {
    id: 9,
    title: "Mastering QuickBooks",
    issuer: "Udemy",
    date: "2025",
    image: udemy1
  },
  {
    id: 10,
    title: "Innovating Facilities Management For Africa's Transformation",
    issuer: "Africa Facilities Management",
    date: "2025",
    image: UR1
  },
   {
    id: 11,
    title: "Neigborhood Development in Africa Cities",
    issuer: "Africxan Facilities Lab",
    date: "2025",
    image: AC1
  },
]

const CertificateCard = ({ certificate, onClick, darkMode }) => {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={certificate.id * 100}
      onClick={() => onClick(certificate)}
      className={`
        group relative rounded-xl overflow-hidden cursor-pointer
        transform transition-all duration-300 hover:-translate-y-2
        ${darkMode 
          ? 'bg-gradient-to-br from-gray-800 to-gray-900 hover:shadow-2xl hover:shadow-sky-500/20' 
          : 'bg-white hover:shadow-2xl hover:shadow-sky-500/20'
        }
        border border-sky-500/20 hover:border-sky-500/50
        transition-all duration-300
      `}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-square">
        <img
          src={certificate.image}
          alt={certificate.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
          <div className="flex gap-3 mb-3">
            <div className="bg-sky-500 rounded-full p-3 transform transition-transform duration-300 group-hover:scale-110">
              <ZoomIn className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-white text-sm font-medium bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
            Click to view
          </p>
        </div>
      </div>

      {/* Title Only */}
      <div className="p-4 text-center">
        <h3 className={`
          text-base sm:text-lg font-semibold line-clamp-2
          ${darkMode ? 'text-white' : 'text-gray-900'}
          group-hover:text-sky-500 transition-colors duration-300
        `}>
          {certificate.title}
        </h3>
      </div>
    </div>
  )
}

const CertificateModal = ({ certificate, onClose, darkMode }) => {
  if (!certificate) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm animate-fadeIn" />
      
      {/* Modal Content - Larger for full certificate view */}
      <div
        className={`
          relative max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl
          animate-slideUp
          ${darkMode ? 'bg-gray-900' : 'bg-white'}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`
            absolute top-4 right-4 z-10 p-2 rounded-full
            transition-all duration-300 hover:rotate-90
            ${darkMode 
              ? 'bg-gray-800 text-white hover:bg-gray-700' 
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
            }
          `}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Full Certificate Image */}
        <div className="p-4 sm:p-6 md:p-8">
          <div className="relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
            <img
              src={certificate.image}
              alt={certificate.title}
              className="w-full h-auto object-contain max-h-[70vh] mx-auto"
            />
          </div>
          
          {/* Certificate Info */}
          <div className="mt-6 text-center">
            <h2 className={`
              text-xl sm:text-2xl md:text-3xl font-bold mb-3
              ${darkMode ? 'text-white' : 'text-gray-900'}
            `}>
              {certificate.title}
            </h2>
            
            <div className="flex flex-wrap gap-3 justify-center mb-4">
              <div className={`
                px-3 py-1 rounded-full text-sm
                ${darkMode ? 'bg-sky-500/20 text-sky-300' : 'bg-sky-100 text-sky-700'}
              `}>
                {certificate.issuer}
              </div>
              <div className={`
                px-3 py-1 rounded-full text-sm
                ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'}
              `}>
                Issued: {certificate.date}
              </div>
            </div>
          </div>

          <p className={`
            text-xs text-center mt-4
            ${darkMode ? 'text-gray-500' : 'text-gray-400'}
          `}>
            Click outside to close • ESC key also works
          </p>
        </div>
      </div>
    </div>
  )
}

const Certificates = ({ darkMode }) => {
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  // Handle ESC key press
  useState(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setSelectedCertificate(null)
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  return (
    <>
      <section
        id="certificates"
        className="py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden"
        style={{
          backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16" data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              <span
                className={darkMode ? 'text-white' : 'text-gray-900'}
              >
                My{' '}
              </span>
              <span
                className="bg-gradient-to-r from-sky-500 to-cyan-600 bg-clip-text text-transparent"
              >
                Certificates
              </span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full mx-auto mb-4" />
            <p
              className="text-base sm:text-lg max-w-2xl mx-auto"
              style={{
                color: darkMode ? '#cbd5e1' : '#475569',
              }}
            >
              Click on any certificate to view it in full size
            </p>
          </div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {certificatesData.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                onClick={setSelectedCertificate}
                darkMode={darkMode}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
        darkMode={darkMode}
      />
    </>
  )
}

export default Certificates