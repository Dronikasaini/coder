import React, { useState } from "react";
import { motion } from "framer-motion";

function Notes() {
  const [notes, setNotes] = useState([
    {
      title: "UI/UX Principles",
      desc: "Color theory and design hierarchy summary.",
      tags: ["design", "ux"],
    },
    {
      title: "React Hooks Notes",
      desc: "useState, useEffect, and useContext explained simply.",
      tags: ["react", "frontend"],
    },
    {
      title: "Operating System",
      desc: "Memory management and process scheduling overview.",
      tags: ["os", "computer"],
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
      <main className="pt-16 px-6 bg-black min-h-screen text-white">
    <div className="min-h-screen bg-black text-white px-6 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
        >
          <h1 className="text-4xl font-extrabold tracking-tight">
            📝 Notes Library
          </h1>

          <div className="flex items-center gap-3 mt-4 sm:mt-0">
            <input
              type="text"
              placeholder="Search notes..."
              className="border border-gray-700 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-5 py-2 rounded-lg font-medium shadow hover:bg-gray-200 transition"
            >
              + Add Note
            </motion.button>
          </div>
        </motion.div>

        {/* Fix: Add padding-top to push content below header */}
        <div className="mt-12">
          {/* Notes Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {filteredNotes.length > 0 ? (
              filteredNotes.map((note, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="bg-gray-900 rounded-xl border border-gray-700 shadow-sm hover:shadow-md transition-all p-6 flex flex-col"
                >
                  <h2 className="text-xl font-semibold mb-2 text-white">
                    {note.title}
                  </h2>
                  <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                    {note.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {note.tags.map((t, i) => (
                      <span
                        key={i}
                        className="bg-white text-black px-2 py-1 rounded-full text-xs font-medium"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex justify-between text-sm">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="text-white hover:underline font-medium"
                    >
                      View
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="text-red-500 hover:underline font-medium"
                    >
                      Delete
                    </motion.button>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center text-gray-400 py-12"
              >
                <p className="text-lg">No notes found 😔</p>
                <p className="text-sm text-gray-500">
                  Try adding a new one or change your search.
                </p>
              </motion.div>
            )}
          </motion.div>
          
        </div>
      </div>
    </div>
    </main>
  );
}

export default Notes;
