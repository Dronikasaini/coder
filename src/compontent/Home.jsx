import React from "react";
import { motion } from "framer-motion";
import {ReactTyped}  from "react-typed";
function Home() {
  console.log("ReactTyped:", ReactTyped);

  return (
    <div className="relative w-full bg-black text-white min-h-screen overflow-hidden">
      {/* ===== Background Glow Effects ===== */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 w-[800px] h-[800px] bg-yellow-500/10 blur-[140px] rounded-full -translate-x-1/2" />
        <div className="absolute top-[40%] right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      {/* ===== HERO SECTION ===== */}
      <section className="flex flex-col justify-center items-center text-center pt-40 sm:pt-56 pb-24 relative z-10 max-w-6xl mx-auto px-6 sm:px-12">
        <motion.h1
          className="text-[28px] sm:text-[70px] font-extrabold leading-tight tracking-wide"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          
          We make sure you become
        </motion.h1>

        <motion.span
          className="text-[26px] sm:text-[68px] text-yellow-400 font-extrabold mb-4 drop-shadow-[0_0_20px_rgba(255,215,0,0.5)]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
        >
          
<ReactTyped
  strings={["FULLSTACK", "FRONTEND", "BACKEND", "DEVOPS", "MOBILE APP", "BLOCKCHAIN"]}

  typeSpeed={50}
  backSpeed={30}
  loop
/>


        
        </motion.span>

        <motion.p
          className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mt-5 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Learn to code with simple lessons, real projects, and tools — building
          confidence with every line of code.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-5"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {[
            { text: "Become a Member →", href: "/membership" },
            { text: "Explore Courses →", href: "/course" },
          ].map((btn, index) => (
            <motion.a
              key={index}
              href={btn.href}
              className="relative px-8 py-3 font-semibold text-black bg-yellow-400 rounded-xl hover:bg-yellow-300 shadow-[0_0_25px_rgba(255,215,0,0.3)] hover:shadow-[0_0_40px_rgba(255,215,0,0.5)] transition-all"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {btn.text}
            </motion.a>
          ))}
        </motion.div>
      </section>

      {/* ===== SECONDARY SECTION ===== */}
      <section className="text-center mt-16 sm:mt-32 px-6 sm:px-12 pb-20 relative z-10">
        <h2 className="text-gray-400 text-sm uppercase tracking-widest font-mono mb-3">
          Connect, Learn & Grow
        </h2>
        <h3 className="text-white text-3xl sm:text-5xl font-bold mb-6">
          Join the Coder’s Gyan Community
        </h3>
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Learn, connect, and grow with fellow coders via YouTube, LinkedIn, and
          Discord. Be part of a supportive network passionate about tech.
        </p>
        <motion.a
          href="#community"
          className="inline-block px-8 py-3 border border-yellow-500 text-yellow-400 rounded-xl hover:bg-yellow-500 hover:text-black transition duration-300 cursor-pointer shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)]"
          whileHover={{ scale: 1.05 }}
        >
          Join the Community
        </motion.a>
      </section>

      {/* ===== CYBER GLOW CARDS ===== */}
      <section className="flex flex-col sm:flex-row sm:gap-x-6 sm:px-12 px-4 w-full pb-32 max-w-[1280px] mx-auto justify-center relative z-10">
        {[
          {
            color: "red",
            title: "Cyber Glow Card",
            text: "Futuristic red glow with glassy blur and soft neon borders.",
          },
          {
            color: "blue",
            title: "Cyber Glow Card",
            text: "Futuristic blue glow with glassy blur and soft neon borders.",
          },
          {
            color: "purple",
            title: "Cyber Glow Card",
            text: "Futuristic purple glow with glassy blur and soft neon borders.",
          },
        ].map((card, index) => (
          <motion.div
            key={index}
            className="w-full sm:w-80 mb-6 sm:mb-0"
            whileHover={{
              scale: 1.07,
              boxShadow: `0 0 50px rgba(0,0,255,0.5)`, // Blue shadow for all cards
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div
              className={`relative bg-black/80 rounded-2xl p-8 shadow-xl border border-blue-500/20
                backdrop-blur-md transition-all duration-500 ease-in-out
                hover:bg-blue-600/30 hover:border-blue-400/60
                hover:scale-110 hover:shadow-[0_0_50px_rgba(0,0,255,0.5)]
                cursor-pointer group overflow-hidden`}
            >
              <h2
                className={`text-3xl font-bold text-white mb-4 text-center drop-shadow-[0_0_12px_rgba(0,0,255,0.6)]`}
              >
                {card.title}
              </h2>
              <p className="text-white/80 text-lg text-center">{card.text}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="bg-gradient-to-b from-gray-900 to-black text-white py-24 px-6 sm:px-12 mt-12 rounded-t-3xl relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-yellow-500 text-sm uppercase font-semibold tracking-widest mb-3">
              Testimonials
            </h2>
            <h3 className="text-white text-3xl sm:text-5xl font-bold mb-4">
              Some Honest Feedbacks
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto mb-12">
              Trusted & loved by many students & professionals.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.3 } },
            }}
          >
            {[
              {
                text: "The lessons are easy to follow and I built real projects. My confidence as a developer skyrocketed!",
                name: "Rahul Kumar",
                role: "Fullstack Student",
              },
              {
                text: "Coder’s Gyan community helped me grow faster. The support is unmatched — highly recommended!",
                name: "Priya Sharma",
                role: "Frontend Developer",
              },
              {
                text: "I landed my first dev job thanks to the roadmap and projects. Best learning experience ever!",
                name: "Aakash Mehta",
                role: "Backend Engineer",
              },
            ].map((t, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8 }}
                className="bg-white/5 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition duration-300 hover:shadow-[0_0_25px_rgba(255,215,0,0.3)] backdrop-blur-md"
              >
                <p className="text-gray-300 italic mb-4">“{t.text}”</p>
                <div className="mt-4">
                  <h4 className="text-yellow-400 font-semibold">{t.name}</h4>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== COMPANY LOGO TABLE SECTION ===== */}
      <section className="mt-32 mb-24 text-center px-6 sm:px-12">
        <h2 className="text-gray-400 text-lg mb-10">
          Our graduates work at leading tech companies
        </h2>

        <div className="overflow-x-auto max-w-3xl mx-auto">
          <table className="min-w-full border border-gray-700 text-gray-300 rounded-xl overflow-hidden">
            <tbody>
              <tr>
                <td className="p-8 border-r border-b border-gray-700">
                  <img
                    src="/logos/google.svg"
                    alt="Google"
                    className="h-12 mx-auto grayscale hover:grayscale-0 transition duration-300"
                  />
                  <p className="mt-3 text-sm text-gray-400">Google</p>
                </td>
                <td className="p-8 border-r border-b border-gray-700">
                  <img
                    src="/logos/amazon.svg"
                    alt="Amazon"
                    className="h-12 mx-auto grayscale hover:grayscale-0 transition duration-300"
                  />
                  <p className="mt-3 text-sm text-gray-400">Amazon</p>
                </td>
                <td className="p-8 border-r border-b border-gray-700">
                  <img
                    src="/logos/meta.svg"
                    alt="Meta"
                    className="h-12 mx-auto grayscale hover:grayscale-0 transition duration-300"
                  />
                  <p className="mt-3 text-sm text-gray-400">Meta</p>
                </td>
                <td className="p-8 border-b border-gray-700">
                  <img
                    src="/logos/microsoft.svg"
                    alt="Microsoft"
                    className="h-12 mx-auto grayscale hover:grayscale-0 transition duration-300"
                  />
                  <p className="mt-3 text-sm text-gray-400">Microsoft</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Home;
