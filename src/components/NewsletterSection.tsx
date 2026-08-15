import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="w-full py-16 sm:py-24 bg-[#F5EFEB] border-t border-[#E8E1D9]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        
        {/* Envelope Icon */}
        <div className="w-10 h-10 rounded-full border border-[#9E7D69]/40 flex items-center justify-center text-[#9E7D69] mb-4">
          <Mail className="w-4 h-4" strokeWidth={1.5} />
        </div>

        {/* Heading */}
        <h2
          id="newsletter-heading"
          className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-[0.14em] font-light text-[#2C2420] uppercase mb-3"
        >
          A LITTLE BEAUTY IN YOUR INBOX
        </h2>

        {/* Subtitle */}
        <p className="text-[14px] sm:text-[15px] text-[#5A4D45] font-light leading-relaxed max-w-lg mb-8">
          Join our community to receive updates on new collections, exclusive editorial content, and early access to sales.
        </p>

        {/* Form or Success State */}
        {submitted ? (
          <div className="p-5 bg-[#FAF8F5] border border-[#D9CEBF] flex items-center space-x-3 text-left max-w-md animate-fadeIn shadow-xs">
            <CheckCircle2 className="w-6 h-6 text-[#9E7D69] flex-shrink-0" />
            <div>
              <p className="font-serif text-[16px] text-[#2C2420] font-medium">Welcome to Hasren Styles</p>
              <p className="text-xs text-[#705F55] mt-0.5">
                A welcome preview guide and special privileges have been dispatched to {email}.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-2 sm:gap-0 shadow-xs">
            <input
              id="newsletter-email-input"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3.5 bg-[#FAF8F5] border border-[#D9CEBF] sm:border-r-0 text-[13px] text-[#2C2420] placeholder-[#9E9187] focus:outline-none focus:border-[#9E7D69] transition-colors"
            />
            <button
              id="newsletter-subscribe-btn"
              type="submit"
              className="px-8 py-3.5 bg-[#8C6B58] hover:bg-[#785947] text-[#FAF8F5] text-[11px] sm:text-[12px] tracking-[0.24em] uppercase font-medium transition-colors"
            >
              SUBSCRIBE
            </button>
          </form>
        )}

        {error && <p className="text-red-700 text-xs mt-2">{error}</p>}

        <p className="text-[10.5px] text-[#8C7A70] tracking-wider uppercase font-light mt-4">
          PRIVACY HONORED &bull; UNSUBSCRIBE AT ANY TIME
        </p>

      </div>
    </section>
  );
};
