import { FaInstagram, FaHeart, FaLinkedin, FaTwitter, FaTiktok } from "react-icons/fa"

const Footer = ({ darkMode }) => {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      style={{
        background: darkMode
          ? 'linear-gradient(to bottom, #000000, #111827)'
          : 'linear-gradient(to bottom, #f3f4f6, #e5e7eb)',
        borderColor: darkMode ? '#374151' : '#d1d5db',
      }}
      className="border-t"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
              Portfolio
            </h3>

            <p
              className="text-sm"
              style={{
                color: darkMode ? '#9ca3af' : '#6b7280',
              }}
            >
              Real Estate Professional | Entrepreneur | Investment Advisor
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/evacynthia74"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all hover:bg-gradient-to-r hover:from-sky-500 hover:to-cyan-500 hover:text-white bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-[#374151]"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.tiktok.com/@meva.cynthia"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all hover:bg-gradient-to-r hover:from-sky-500 hover:to-cyan-500 hover:text-white bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-[#374151]"
            >
              <FaTiktok />
            </a>

            <a
              href="https://www.linkedin.com/in/umutangampundu-eve-98569122a/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all hover:bg-gradient-to-r hover:from-sky-500 hover:to-cyan-500 hover:text-white bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-[#374151]"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://x.com/evacynthia5?s=11"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-all hover:bg-gradient-to-r hover:from-sky-500 hover:to-cyan-500 hover:text-white bg-[#374151] dark:bg-[#f3f4f6] text-white dark:text-[#374151]"
            >
              <FaTwitter />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-sm flex items-center justify-center md:justify-end gap-1" style={{
              color: darkMode ? '#9ca3af' : '#6b7280',
            }}>
              © {currentYear} Made with
              <FaHeart className="text-red-500" />
              by
              <span className="text-sky-500">
                Mr Robert
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer