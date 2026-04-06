import React, { useState, useEffect } from "react";
import { FiAlignJustify } from "react-icons/fi";
import { RxCross1 } from "react-icons/rx";
import { GoArrowUpRight } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

function Header() {
  
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Home", path: "/home" },
    { name: "Courses", path: "/course" },
    { name: "Notes", path: "/Notes" },
    { name: "Membership", path: "/membership" },
  ];

  const megaMenu = {
    "Learn & Explore": [
      { name: "Blog", path: "/blog" },
      { name: "News", path: "/news" },
      { name: "Events", path: "/events" },
    ],
    "Company": [
      { name: "About Us", path: "/about" },
      { name: "Team", path: "/team" },
      { name: "Careers", path: "/careers" },
    ],
    "Support": [
      { name: "Contact", path: "/contact" },
      { name: "FAQ", path: "/faq" },
      { name: "Help Center", path: "/support" },
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const columnVariants = {
    hidden: { opacity: 0, y: -10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <AnimatePresence>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-black/90 backdrop-blur-md shadow-md" : "bg-black"
        }`}
      >
        <div className="flex justify-between items-center h-16 px-4 md:px-10 text-white">
          {/* Logo */}
          <motion.div
            className="abc  cursor-pointer select-none ml-6 md:ml-56"
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/")}
          >
            MySite
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 relative ">
            {menuItems.map((item) => (
              <div
                key={item.name}
                className="relative flex flex-col items-center abc"
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <motion.span
                  whileHover={{ y: -2 }}
                  className={`cursor-pointer transition-colors duration-300 ${
                    isActive(item.path)
                      ? "text-yellow-400"
                      : "hover:text-yellow-300"
                  }`}
                  onClick={() => navigate(item.path)}
                >
                  {item.name}
                </motion.span>

                {/* Animated underline */}
                {(hoveredItem === item.name || isActive(item.path)) && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-1 h-[2px] bg-yellow-400 rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    style={{ width: "100%" }}
                  />
                )}
              </div>
            ))}

            {/* Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button className="hover:text-yellow-300 flex items-center gap-1 abc">
                Other ▾
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    key="mega-menu"
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                    variants={containerVariants}
                    className="absolute bg-white text-black mt-2 p-6 rounded-lg shadow-2xl w-[450px] flex justify-start gap-8 z-50"
                  >
                    {Object.keys(megaMenu)
                      .slice(0, 2) // Only show first 2 columns
                      .map((col) => (
                        <motion.div
                          key={col}
                          variants={columnVariants}
                          className="flex flex-col space-y-2"
                        >
                          <h4 className=" mb-2 text-gray-700 border-b border-gray-200 pb-1">
                            {col}
                          </h4>
                          {megaMenu[col].map((item) => (
                            <span
                              key={item.name}
                              className="cursor-pointer hover:text-yellow-600 transition-colors abc"
                              onClick={() => navigate(item.path)}
                            >
                              {item.name}
                            </span>
                          ))}
                        </motion.div>
                      ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Section */}
          <div className="hidden md:flex items-center space-x-4 abc">
            <motion.span
              whileHover={{ scale: 1.1 }}
              className="cursor-pointer hover:text-yellow-300"
              onClick={() => navigate("/login")}
            >
              Login
            </motion.span>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="h-8 px-4 rounded bg-gray-200 text-black flex items-center gap-1 cursor-pointer hover:bg-yellow-200 abc"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard <GoArrowUpRight />
            </motion.div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden text-2xl cursor-pointer">
            {menuOpen ? (
              <RxCross1 onClick={() => setMenuOpen(false)} />
            ) : (
              <FiAlignJustify onClick={() => setMenuOpen(true)} />
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="md:hidden bg-white text-black absolute top-16 left-0 right-0 mx-4 rounded-lg shadow-lg p-4"
            >
              <div className="flex flex-col gap-3">
                {menuItems.map((item) => (
                  <motion.span
                    key={item.name}
                    whileTap={{ scale: 0.95 }}
                    className={`cursor-pointer hover:text-yellow-500 ${
                      isActive(item.path) ? "text-yellow-600 font-medium" : ""
                    }`}
                    onClick={() => {
                      navigate(item.path);
                      setMenuOpen(false);
                    }}
                  >
                    {item.name}
                  </motion.span>
                ))}

                {Object.values(megaMenu)
                  .flat()
                  .map((item) => (
                    <motion.span
                      key={item.name}
                      whileTap={{ scale: 0.95 }}
                      className="cursor-pointer hover:text-yellow-500"
                      onClick={() => {
                        navigate(item.path);
                        setMenuOpen(false);
                      }}
                    >
                      {item.name}
                    </motion.span>
                  ))}

                <div
                  className=" abc cursor-pointer hover:text-yellow-500 mt-2"
                  onClick={() => {
                    navigate("/login");
                    setMenuOpen(false);
                  }}
                >
                  Login
                </div>

                <div
                  className=" abc cursor-pointer hover:text-yellow-500 flex items-center gap-1"
                  onClick={() => {
                    navigate("/dashboard");
                    setMenuOpen(false);
                  }}
                >
                  Dashboard <GoArrowUpRight />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </AnimatePresence>
  );
}

export default Header;
