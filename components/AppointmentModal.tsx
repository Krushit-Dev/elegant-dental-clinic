import React, { useEffect, useState, useCallback } from 'react';

type AppointmentModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const services = [
  'General Consultation',
  'Scaling and Polishing',
  'Tooth Filling',
  'Root Canal Treatment',
  'Crowns and Bridges',
  'Veneers and Smile Design',
  'Tooth Whitening',
  'Pediatric Dentistry',
  'Orthodontic Consultation',
  'Dentures and Missing Tooth Solutions',
];

type Country = {
  name: string;
  code: string;
  dial: string;
};

const countryOptions: Country[] = [
  { name: 'United Arab Emirates', code: 'AE', dial: '+971' },
  { name: 'United States', code: 'US', dial: '+1' },
  { name: 'United Kingdom', code: 'GB', dial: '+44' },
  { name: 'India', code: 'IN', dial: '+91' },
  { name: 'Canada', code: 'CA', dial: '+1' },
  { name: 'Australia', code: 'AU', dial: '+61' },
  { name: 'Germany', code: 'DE', dial: '+49' },
  { name: 'France', code: 'FR', dial: '+33' },
  { name: 'Saudi Arabia', code: 'SA', dial: '+966' },
  { name: 'Qatar', code: 'QA', dial: '+974' },
  { name: 'Oman', code: 'OM', dial: '+968' },
  { name: 'Kuwait', code: 'KW', dial: '+965' },
  { name: 'Bahrain', code: 'BH', dial: '+973' },
  { name: 'Pakistan', code: 'PK', dial: '+92' },
  { name: 'Philippines', code: 'PH', dial: '+63' },
  { name: 'Singapore', code: 'SG', dial: '+65' },
  { name: 'Malaysia', code: 'MY', dial: '+60' },
  { name: 'Egypt', code: 'EG', dial: '+20' },
  { name: 'South Africa', code: 'ZA', dial: '+27' },
  { name: 'Turkey', code: 'TR', dial: '+90' },
];

const flagFor = (code: string) =>
  code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));

const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: services[0],
    date: '',
    time: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [showTime, setShowTime] = useState(false);
  const [timeSelection, setTimeSelection] = useState({ hour: '12', minute: '00', meridian: 'PM' });
  const [selectedCountry, setSelectedCountry] = useState<Country>(countryOptions[0]);
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: services[0],
        date: '',
        time: '',
        message: '',
      });
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleEsc = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    },
    [isOpen, onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [handleEsc]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Appointment form submission:', formData);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: services[0],
      date: '',
      time: '',
      message: '',
    });
    onClose();
  };

  const handleDateSelect = (date: Date) => {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, '0');
    const day = `${date.getDate()}`.padStart(2, '0');
    setFormData((prev) => ({ ...prev, date: `${year}-${month}-${day}` }));
    setShowCalendar(false);
  };

  const hours = Array.from({ length: 12 }, (_, i) => `${i + 1}`.padStart(2, '0'));
  const minutes = Array.from({ length: 12 }, (_, i) => `${i * 5}`.padStart(2, '0'));
  const meridians = ['AM', 'PM'];

  const handleTimeSelect = (update: Partial<typeof timeSelection>, closeAfter = false) => {
    const next = { ...timeSelection, ...update };
    setTimeSelection(next);
    setFormData((prev) => ({ ...prev, time: `${next.hour}:${next.minute} ${next.meridian}` }));
    if (closeAfter) setShowTime(false);
  };

  const filteredCountries = countryOptions.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.dial.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setShowCountryPicker(false);
  };

  const renderCalendar = () => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0);
    const startWeekday = start.getDay(); // 0 Sunday
    const days = end.getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < startWeekday; i++) cells.push(null);
    for (let d = 1; d <= days; d++) cells.push(d);

    return (
      <div className="absolute left-0 top-[110%] z-[10000] bg-white text-black rounded-xl shadow-2xl p-4 w-80 max-h-[460px] overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            className="px-2 py-1 text-sm font-semibold text-primary"
            onClick={() => setCalendarMonth(new Date(year, month - 1, 1))}
          >
            ‹
          </button>
          <div className="font-semibold text-primary">
            {calendarMonth.toLocaleString('default', { month: 'long' })} {year}
          </div>
          <button
            type="button"
            className="px-2 py-1 text-sm font-semibold text-primary"
            onClick={() => setCalendarMonth(new Date(year, month + 1, 1))}
          >
            ›
          </button>
        </div>
        <div className="max-h-[380px] overflow-y-auto overscroll-contain pr-1">
          <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-1">
            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-sm pb-2">
            {cells.map((day, idx) => {
              if (day === null) return <div key={idx} />;
              const isSelected = formData.date === `${year}-${`${month+1}`.padStart(2,'0')}-${`${day}`.padStart(2,'0')}`;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleDateSelect(new Date(year, month, day))}
                  className={`py-2 rounded-lg hover:bg-accent hover:text-white transition ${
                    isSelected ? 'bg-accent text-white' : 'bg-gray-100 text-primary'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderCountryPicker = () => (
    <div className="absolute left-0 top-[110%] z-[10000] bg-white text-black rounded-xl shadow-2xl p-3 w-72">
      <input
        type="text"
        value={countrySearch}
        onChange={(e) => setCountrySearch(e.target.value)}
        placeholder="Search"
        className="w-full border border-gray-200 rounded-lg px-3 py-2 mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
      />
      <div className="max-h-64 overflow-y-auto no-scrollbar space-y-1">
        {filteredCountries.map((c) => (
          <button
            key={c.code}
            type="button"
            onClick={() => handleCountrySelect(c)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-left"
          >
            <span className="flex items-center gap-2">
              <img
                src={`https://flagcdn.com/20x15/${c.code.toLowerCase()}.png`}
                alt={c.name}
                className="w-5 h-4 rounded-sm object-cover"
              />
              <span className="text-primary">{c.name}</span>
            </span>
            <span className="text-sm text-gray-600">{c.dial}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const renderTimePicker = () => {
    return (
      <div className="absolute right-0 top-[110%] z-[10000] bg-white text-black rounded-xl shadow-2xl p-4 w-72">
        <div className="grid grid-cols-3 gap-3 text-center text-sm">
          <div className="max-h-48 overflow-y-auto no-scrollbar space-y-1">
            {hours.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => handleTimeSelect({ hour: h })}
                className={`w-full py-2 rounded-lg hover:bg-accent hover:text-white transition ${timeSelection.hour === h ? 'bg-accent text-white' : 'bg-gray-100 text-primary'}`}
              >
                {h}
              </button>
            ))}
          </div>
          <div className="max-h-48 overflow-y-auto no-scrollbar space-y-1">
            {minutes.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleTimeSelect({ minute: m })}
                className={`w-full py-2 rounded-lg hover:bg-accent hover:text-white transition ${timeSelection.minute === m ? 'bg-accent text-white' : 'bg-gray-100 text-primary'}`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="max-h-48 overflow-y-auto no-scrollbar space-y-1">
            {meridians.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleTimeSelect({ meridian: m }, true)}
                className={`w-full py-2 rounded-lg hover:bg-accent hover:text-white transition ${timeSelection.meridian === m ? 'bg-accent text-white' : 'bg-gray-100 text-primary'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
    <style>{`.no-scrollbar::-webkit-scrollbar{display:none;} .no-scrollbar{-ms-overflow-style:none;scrollbar-width:none;}`}</style>
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4 py-6"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative w-full max-w-2xl text-white rounded-2xl shadow-2xl p-5 md:p-8 max-h-[85vh] overflow-hidden"
        style={{ backgroundColor: '#0B1531' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          aria-label="Close appointment form"
          className="absolute top-4 right-4 text-white text-2xl hover:text-accent w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10"
        >
          ×
        </button>
        <div className="no-scrollbar overflow-y-auto pr-1" style={{ maxHeight: '75vh' }}>
          <h2 className="text-center font-serif font-semibold text-2xl md:text-[28px] mb-6">Book Appointment</h2>

          {!submitted ? (
          <form className="space-y-5 pb-8" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wide text-gray-300">Full Name</label>
              <input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
              className="w-full bg-transparent border-0 border-b border-white/30 focus:border-accent focus:ring-0 text-white placeholder-gray-300"
                placeholder="Enter your full name"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wide text-gray-300">Email Address</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              className="w-full bg-transparent border-0 border-b border-white/30 focus:border-accent focus:ring-0 text-white placeholder-gray-300"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-1 relative">
              <label className="text-xs uppercase tracking-wide text-gray-300">Phone</label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowCountryPicker((prev) => !prev)}
                  className="inline-flex items-center justify-center px-3 py-2 rounded-md bg-white/10 text-sm text-white border border-white/20 gap-2"
                >
                  <img
                    src={`https://flagcdn.com/24x18/${selectedCountry.code.toLowerCase()}.png`}
                    alt={selectedCountry.name}
                    className="w-5 h-4 rounded-sm object-cover"
                  />
                  <span>{selectedCountry.dial}</span>
                </button>
                {showCountryPicker && renderCountryPicker()}
                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-0 border-b border-white/30 focus:border-accent focus:ring-0 text-white placeholder-gray-300"
                  placeholder="Phone number"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wide text-gray-300">Service</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-transparent border-0 border-b border-white/30 focus:border-accent focus:ring-0 text-white"
              >
                {services.map((service) => (
                  <option key={service} className="text-white" style={{ backgroundColor: '#0B1531' }}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1 relative">
                <label className="text-xs uppercase tracking-wide text-gray-300">Date</label>
                <input
                  name="date"
                  type="text"
                  value={formData.date}
                  onClick={() => setShowCalendar((prev) => !prev)}
                  placeholder="Select a date"
                  readOnly
                  required
                  className="w-full bg-transparent border-0 border-b border-white/30 focus:border-accent focus:ring-0 text-white cursor-pointer"
                />
                {showCalendar && renderCalendar()}
              </div>
              <div className="space-y-1 relative">
                <label className="text-xs uppercase tracking-wide text-gray-300">Time</label>
                <input
                  name="time"
                  type="text"
                  value={formData.time}
                  onClick={() => setShowTime((prev) => !prev)}
                  placeholder="Select time"
                  readOnly
                  required
                  className="w-full bg-transparent border-0 border-b border-white/30 focus:border-accent focus:ring-0 text-white cursor-pointer"
                />
                {showTime && renderTimePicker()}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wide text-gray-300">Message</label>
              <textarea
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-transparent border-0 border-b border-white/30 focus:border-accent focus:ring-0 text-white placeholder-gray-300"
                placeholder="Share any specific concerns..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#F28C28] hover:bg-[#e07c1f] text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Submit
            </button>
          </form>
        ) : (
          <div className="text-center space-y-6 py-6">
            <h3 className="text-xl font-serif font-semibold">Thank you</h3>
            <p className="text-gray-200">
              Our team will contact you to confirm your appointment.
            </p>
            <button
              onClick={handleClose}
              className="w-full bg-[#F28C28] hover:bg-[#e07c1f] text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
    </>
  );
};

export default AppointmentModal;

