"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle } from "lucide-react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating button */}
      <div className="fixed right-6 bottom-8 z-50 md:right-10 md:bottom-12">
        <AnimatePresence>
          {!open && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              onClick={() => setOpen(true)}
              aria-label="Open chat"
              className="w-14 h-14 rounded-full bg-accent hover:bg-accent-hover shadow-lg flex items-center justify-center text-white transition-colors"
            >
              <MessageCircle size={24} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Chat Panel */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-[320px] bg-surface border border-border rounded-lg shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-surface-elevated border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                    <MessageCircle size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text-primary">AI Assistant</div>
                    <div className="text-xs text-text-muted">Coming Soon</div>
                  </div>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="p-2 rounded-md hover:bg-surface transition-colors text-text-secondary hover:text-text-primary"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <div className="p-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white flex-shrink-0">
                    <MessageCircle size={14} />
                  </div>
                  <div className="bg-surface-elevated border border-border rounded-lg p-3 text-sm text-text-secondary">
                    <p className="mb-2">Hello! 👋</p>
                    <p className="text-xs text-text-muted">
                      This chatbot feature is currently under development. Work is in progress and it will be live soon.
                    </p>
                  </div>
                </div>

                {/* Disabled Input */}
                <div>
                  <input
                    type="text"
                    placeholder="Message (coming soon...)"
                    disabled
                    className="w-full px-3 py-2 rounded-lg bg-background border border-border text-text-muted placeholder:text-text-muted outline-none cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="px-4 py-3 border-t border-border text-xs text-text-muted text-center">
                v0.1 - Under Development
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
