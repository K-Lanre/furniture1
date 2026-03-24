import React, { useState } from 'react';
import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { Modal } from 'react-responsive-modal';

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Please provide more details"),
  file: z.any().optional() // Simulate file upload
});

export default function Contact() {
  const [showSuccess, setShowSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useRHForm({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    setShowSuccess(true);
    reset();
  };

  return (
    <div className="pt-24 min-h-screen bg-black flex flex-col">
      <div className="flex-grow flex flex-col md:flex-row">
        
        {/* Left: Form Area (60%) */}
        <div className="w-full md:w-[60%] p-8 md:p-16 lg:p-24 overflow-y-auto bg-[#0a0a0a]">
          <h1 className="text-4xl md:text-5xl font-serif text-gold tracking-widest uppercase mb-4">Start a Dialogue</h1>
          <p className="text-gray-400 mb-12 max-w-lg">Commissioning bespoke furniture requires deep understanding. Share your initial thoughts, and our design team will guide you through the journey.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">Full Name</label>
                <input 
                  {...register("name")} 
                  className={`w-full bg-transparent border-b ${errors.name ? 'border-red-500' : 'border-gray-700'} text-white py-3 focus:border-gold focus:outline-none transition-colors`} 
                  placeholder="John Doe"
                />
                {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
              </div>
              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  {...register("email")} 
                  className={`w-full bg-transparent border-b ${errors.email ? 'border-red-500' : 'border-gray-700'} text-white py-3 focus:border-gold focus:outline-none transition-colors`} 
                  placeholder="john@example.com"
                />
                {errors.email && <span className="text-red-500 text-xs mt-1 block">{errors.email.message}</span>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  {...register("phone")} 
                  className={`w-full bg-transparent border-b ${errors.phone ? 'border-red-500' : 'border-gray-700'} text-white py-3 focus:border-gold focus:outline-none transition-colors`} 
                  placeholder="+234 800 000 0000"
                />
                {errors.phone && <span className="text-red-500 text-xs mt-1 block">{errors.phone.message}</span>}
              </div>
              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">Service Required</label>
                <select 
                  {...register("service")} 
                  className={`w-full bg-black border-b ${errors.service ? 'border-red-500' : 'border-gray-700'} text-white py-3 focus:border-gold focus:outline-none transition-colors cursor-pointer appearance-none`}
                >
                  <option value="" disabled selected>Select an option</option>
                  <option value="Residential">Residential Fit-Out</option>
                  <option value="Commercial">Commercial Office</option>
                  <option value="Hospitality">Hospitality/Hotel</option>
                  <option value="Single">Single Bespoke Piece</option>
                </select>
                {errors.service && <span className="text-red-500 text-xs mt-1 block">{errors.service.message}</span>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">Project Details</label>
              <textarea 
                {...register("message")} 
                rows="4" 
                className={`w-full bg-transparent border-b ${errors.message ? 'border-red-500' : 'border-gray-700'} text-white py-3 focus:border-gold focus:outline-none transition-colors resize-none`} 
                placeholder="Tell us about the space, style, and timeline..."
              ></textarea>
              {errors.message && <span className="text-red-500 text-xs mt-1 block">{errors.message.message}</span>}
            </div>

            <div>
              <label className="block text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">Upload References (Sketches/Moodboards)</label>
              <input 
                type="file" 
                {...register("file")} 
                className="w-full text-gray-400 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:font-bold file:uppercase file:tracking-widest file:bg-gray-800 file:text-white hover:file:bg-gold hover:file:text-black transition-colors"
              />
            </div>

            <button type="submit" className="w-full mt-8 py-5 bg-gold text-black uppercase tracking-widest text-sm font-bold hover:bg-yellow-500 transition-colors shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]">
              Submit Inquiry
            </button>
          </form>
        </div>

        {/* Right: Info & Map (40%) */}
        <div className="w-full md:w-[40%] bg-dark flex flex-col border-l border-gray-900">
          <div className="p-8 md:p-16 flex-grow flex flex-col justify-center space-y-12">
            <div>
              <h3 className="text-xl font-serif text-gold uppercase tracking-widest mb-6">Direct Contact</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <Phone size={24} className="text-gray-500 mr-4 mt-1" />
                  <div>
                    <span className="block text-white text-lg">+234 (0) 800 589 8741</span>
                    <a href="#" className="text-sm text-gold hover:text-yellow-400 transition-colors uppercase tracking-widest mt-1 inline-block">WhatsApp Us</a>
                  </div>
                </li>
                <li className="flex items-start">
                  <Mail size={24} className="text-gray-500 mr-4 mt-1" />
                  <div>
                    <span className="block text-white text-lg">studio@furnitureco.com</span>
                    <span className="block text-sm text-gray-500 mt-1">For press: pr@furnitureco.com</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <Clock size={24} className="text-gray-500 mr-4 mt-1" />
                  <div>
                    <span className="block text-white text-lg">Mon - Sat: 9:00 AM - 6:00 PM</span>
                    <span className="block text-sm text-gray-500 mt-1">Showroom visits by appointment only.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Map iframe placeholder (grayscale) */}
          <div className="h-64 md:h-96 w-full filter grayscale contrast-125 opacity-80">
            <iframe 
              title="Lagos Workshop Map"
              width="100%" 
              height="100%" 
              frameBorder="0" 
              scrolling="no" 
              marginHeight="0" 
              marginWidth="0" 
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Victoria%20Island,%20Lagos,%20Nigeria+(Furniture%20Co.)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal open={showSuccess} onClose={() => setShowSuccess(false)} center classNames={{ modal: 'max-w-md w-full p-12 bg-[#0a0a0a] rounded-xl border border-gold text-center shadow-[0_0_50px_rgba(212,175,55,0.15)]' }}>
        <h2 className="text-4xl font-serif text-gold mb-4">Thank You</h2>
        <div className="h-0.5 w-16 bg-gold mx-auto mb-6"></div>
        <p className="text-gray-300 mb-8 leading-relaxed">Your inquiry has been received. Our senior design team will review your requirements and respond within 24 hours.</p>
        <button onClick={() => setShowSuccess(false)} className="px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-black uppercase tracking-widest text-xs font-bold transition-colors">
          Close
        </button>
      </Modal>
    </div>
  );
}
