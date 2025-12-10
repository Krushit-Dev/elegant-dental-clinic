import React from 'react';
import { Activity, Shield } from 'lucide-react';

const Process: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Prophylaxis Section */}
        <div className="flex flex-col lg:flex-row gap-16 mb-24 items-center">
            <div className="lg:w-1/2 relative">
                <div className="absolute inset-0 bg-blue-50 rounded-3xl transform rotate-3"></div>
                 <img src="/images/Dental-Prophylaxis.png" alt="Dental Prophylaxis" className="relative rounded-3xl shadow-lg z-10" />
            </div>
            <div className="lg:w-1/2">
                <div className="flex items-center gap-3 mb-4">
                    <Shield className="text-accent" size={28} />
                    <h3 className="text-2xl font-serif font-bold text-primary">Dental Prophylaxis</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                    Prophylaxis means 'to prevent beforehand'. It is a thorough cleaning procedure to prevent disease and damage to the teeth and gums.
                </p>
                <div className="space-y-6">
                    <div className="flex gap-4">
                        <div className="w-1 bg-accent rounded-full"></div>
                        <div>
                            <h4 className="font-bold text-primary">Scaling</h4>
                            <p className="text-sm text-gray-500">Removes built-up plaque, calculus, and deposits that cause gum bleeding.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-1 bg-accent rounded-full"></div>
                        <div>
                            <h4 className="font-bold text-primary">Polishing</h4>
                            <p className="text-sm text-gray-500">Creates a smooth surface to prevent plaque buildup and gives a glossy look.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-1 bg-accent rounded-full"></div>
                        <div>
                            <h4 className="font-bold text-primary">Fluoride Varnish</h4>
                            <p className="text-sm text-gray-500">Restores minerals and strengthens enamel to prevent cavities.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Root Canal Section */}
        <div className="bg-primary rounded-3xl p-8 md:p-12 text-white">
            <div className="text-center max-w-2xl mx-auto mb-12">
                <h3 className="text-3xl font-serif font-bold mb-4">Root Canal Treatment</h3>
                <p className="text-gray-300">
                    When decay reaches the nerve, we save your tooth instead of extracting it. We use cutting-edge technology to keep it effective and affordable.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { title: "Remove", desc: "Decayed part and infected pulp tissue are carefully removed." },
                    { title: "Clean", desc: "The canals are thoroughly cleaned, shaped, and disinfected." },
                    { title: "Restore", desc: "Sealed with gutta percha and restored with a crown for strength." }
                ].map((step, idx) => (
                    <div key={idx} className="relative bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                        <div className="absolute -top-4 left-6 w-8 h-8 bg-accent rounded-full flex items-center justify-center font-bold text-white shadow-lg">
                            {idx + 1}
                        </div>
                        <h4 className="text-xl font-bold mt-4 mb-2">{step.title}</h4>
                        <p className="text-gray-400 text-sm">{step.desc}</p>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
};

export default Process;