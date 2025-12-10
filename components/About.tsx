import React from 'react';
import { Heart, Smile, Sparkles, ShieldCheck, Target, Star } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-white">
      {/* Hero */}
      <div className="bg-cream py-16 lg:py-20 border-b border-orange-100">
        <div className="container mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h4 className="text-accent font-bold uppercase tracking-[0.25em] text-xs">About Us</h4>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary leading-snug">
              Women-owned, patient-first dentistry blending compassion with advanced care.
            </h1>
            <p className="text-gray-700 leading-relaxed text-lg">
              Since 2019, Elegant Dental Clinic has bridged the gap between premium dentistry and affordability.
              We pair modern technology with transparent, gentle care so every visit feels reassuring and predictable.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Years of Care', value: '5+', icon: Sparkles },
                { label: 'Happy Smiles', value: '10K+', icon: Smile },
                { label: '5-Star Reviews', value: '1K+', icon: Star },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="bg-white shadow-sm rounded-2xl p-4 border border-orange-50 text-center"
                  >
                    <div className="flex justify-center mb-2 text-accent">
                      <Icon size={20} />
                    </div>
                    <div className="text-2xl font-bold text-primary">{item.value}</div>
                    <p className="text-xs tracking-wide text-gray-600 uppercase">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="bg-white rounded-3xl shadow-xl p-3 flex items-center justify-center aspect-[4/5] w-full max-w-[520px]">
              <img
                src="/images/aboutus-image-1.png"
                alt="Clinic interior"
                className="h-full w-full object-contain rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Motto & Vision Statement */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-gradient-to-br from-orange-50 via-white to-white rounded-[36px] p-10 md:p-12 shadow-sm border border-orange-100">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-orange-600 mb-4">Our motto:</h3>
            <p className="text-xl md:text-2xl text-primary leading-relaxed text-left">
              Quality and affordability are <br className="hidden md:block" />
              the two sides of our coin.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 via-white to-white rounded-[36px] p-10 md:p-12 shadow-sm border border-blue-100">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">Our vision:</h3>
            <ul className="space-y-3 text-xl md:text-2xl text-primary leading-relaxed">
              {[
                'To make you smile.',
                'We restore your lost smile.',
                'We repair your aching tooth.',
                'We replace your missing tooth.',
                'We do it all with a smile.',
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1.5 text-base md:text-lg">•</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Core Values - Bento grid */}
      <div className="bg-primary text-gray-100 py-16">
        <div className="container mx-auto px-4 md:px-8">
          <h3 className="text-2xl font-serif font-bold text-white mb-6">Our Core Values</h3>
          <div className="grid gap-5 md:grid-cols-6">
            {[
              { title: 'Integrity & Transparency', desc: 'Clear communication on diagnosis, plans, and costs—no surprises.', icon: ShieldCheck, span: 'md:col-span-3' },
              { title: 'Compassion & Comfort', desc: 'Anxiety-aware care, gentle techniques, and a calming environment.', icon: Heart, span: 'md:col-span-3' },
              { title: 'Quality & Innovation', desc: 'Modern tech, evidence-based treatments, and continuous learning.', icon: Sparkles, span: 'md:col-span-2' },
              { title: 'Patient-Centered Care', desc: 'Personalized plans that fit your goals, timeline, and budget.', icon: Smile, span: 'md:col-span-2' },
              { title: 'Teamwork', desc: 'Collaborative specialists focused on complete, coordinated care.', icon: Star, span: 'md:col-span-2' },
              { title: 'Community', desc: 'Serving families across Dubai with accessible, ethical dentistry.', icon: Heart, span: 'md:col-span-6' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`${item.span} bg-white/5 border border-white/10 rounded-2xl p-6 md:p-7 backdrop-blur-sm flex flex-col gap-3 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.4)]`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Icon size={20} />
                    </span>
                    <h4 className="text-lg md:text-xl font-semibold text-white">{item.title}</h4>
                  </div>
                  <p className="text-sm md:text-base text-gray-200 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Promise */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="bg-white shadow-xl rounded-3xl border border-orange-100 overflow-hidden">
          <div className="bg-accent text-white px-6 py-4 font-semibold uppercase tracking-wide">Our Promise</div>
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-orange-100">
            {[
              { title: 'Quality, Every Time', desc: 'Top-tier materials and meticulous technique for lasting results.' },
              { title: 'Personal & Compassionate', desc: 'We listen first, then tailor treatments to your comfort level.' },
              { title: 'Transparent & Predictable', desc: 'Clear options, timelines, and costs—decisions made with confidence.' },
            ].map((item) => (
              <div key={item.title} className="p-6">
                <h5 className="text-lg font-serif font-bold text-primary mb-2">{item.title}</h5>
                <p className="text-gray-700 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 bg-pink-50 text-pink-700 rounded-full text-sm font-semibold border border-pink-100">
          <Heart size={16} fill="currentColor" />
          Women Owned Clinic
        </div>
      </div>
    </section>
  );
};

export default About;