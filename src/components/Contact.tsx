import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Linkedin, Github } from './CustomIcons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset status after 5s
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-navy-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
            Get In <span className="bg-gradient-to-r from-purple-accent to-blue-accent bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-accent to-blue-accent mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 text-base">
            Have an open internship position, a software engineering role, or a technical inquiry? Send a message directly.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Recruiter Quick Message Form (7/12) */}
          <div className="lg:col-span-7 glass rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-navy-800 text-left flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Average response window: Less than 12 hours.
                </p>
              </div>

              {submitStatus === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3"
                >
                  <CheckCircle className="text-emerald-500 mx-auto" size={36} />
                  <h4 className="text-base font-bold text-slate-950 dark:text-white">Message Transmitted Successfully!</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Your communication has been securely logged and sent to Sadhana P.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-9050 text-slate-800 dark:text-slate-100 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-purple-accent/65 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Your Email Address
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-9050 text-slate-800 dark:text-slate-100 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-purple-accent/65 transition-colors"
                        placeholder="john@organization.com"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Subject Matter
                    </label>
                    <input
                      required
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-9050 text-slate-800 dark:text-slate-100 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-purple-accent/65 transition-colors"
                      placeholder="Opportunities, Placements, Collaboration..."
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Message Content
                    </label>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-9050 text-slate-800 dark:text-slate-100 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-purple-accent/65 transition-colors resize-none"
                      placeholder="Write your email contents here..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-accent to-blue-accent font-semibold text-white flex items-center justify-center space-x-2 shadow-lg shadow-purple-accent/15 transition-all hover:scale-[1.01] hover:shadow-purple-accent/25 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Contact Credentials & SVG Interactive Radar Map (5/12) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Info details card */}
            <div className="glass p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-navy-800 text-left space-y-6 flex-1">
              <div>
                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                  Direct Coordinates
                </h3>
                <p className="text-xs text-purple-accent/80 dark:text-purple-accent font-semibold mt-1">
                  "I'm open to internships, software development roles, and collaborative projects."
                </p>
              </div>

              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-accent/10 flex items-center justify-center text-purple-accent">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Mobile Number</p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">+91 98765 43210</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-accent/10 flex items-center justify-center text-purple-accent">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Email Coordinate</p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">sadhana.p@email.com</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-accent/10 flex items-center justify-center text-purple-accent">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Work Location Base</p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Chennai, India</p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-slate-100 dark:border-navy-800 flex space-x-3">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 py-2 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-900 rounded-xl flex items-center justify-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-purple-accent transition-colors"
                >
                  <Linkedin size={14} />
                  <span>LinkedIn</span>
                </a>
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 py-2 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-900 rounded-xl flex items-center justify-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-purple-accent transition-colors"
                >
                  <Github size={14} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Stylized SVG Map Widget */}
            <div className="glass p-4 rounded-3xl border border-slate-200 dark:border-navy-800 text-left h-44 relative overflow-hidden flex flex-col justify-end">
              {/* Map background placeholder (SVG outline representation of India) */}
              <div className="absolute inset-0 opacity-15 dark:opacity-10 bg-slate-200 dark:bg-navy-900 flex items-center justify-center">
                <svg className="w-full h-full p-2" viewBox="0 0 100 100" fill="currentColor">
                  {/* Simplified India Path representation for layout beauty */}
                  <path d="M45,15 L52,18 L55,25 L50,35 L52,45 L58,50 L53,60 L54,75 L50,90 L48,90 L42,75 L45,65 L35,55 L32,45 L38,30 Z" />
                </svg>
              </div>

              {/* Glowing Radar Pulse over Chennai (approximately right side of Southern India) */}
              <div className="absolute bottom-10 right-[42%] z-10 flex items-center justify-center">
                <span className="absolute inline-flex h-6 w-6 rounded-full bg-purple-accent opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-accent" />
              </div>

              {/* Overlay label */}
              <div className="z-10 p-2 space-y-1">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-900 dark:text-white">
                  <MapPin size={12} className="text-purple-accent" />
                  <span>Base Location: Chennai</span>
                </div>
                <p className="text-[10px] text-slate-500">
                  Ready to relocate or work remotely across product offices.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
