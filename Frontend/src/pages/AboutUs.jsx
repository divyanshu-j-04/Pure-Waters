import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Droplets,
  ShieldCheck,
  Truck,
  MapPin,
  Phone,
  Mail,
  Clock,
  Package,
  Award,
} from "lucide-react";

const AboutUs = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: ShieldCheck,
      title: "Purification",
      description:
        "Processed through purification technology, we make sure every drop you drink is safe, refreshing, and healthy.",
    },
    {
      icon: Truck,
      title: "Fast Doorstep Delivery",
      description:
        "Reliable doorstep delivery service for households, offices, events, and corporate complexes.",
    },
    {
      icon: Award,
      title: "Strict Quality Standards",
      description:
        "Rigorous hygiene protocols maintained in every single sealed container.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-800 selection:bg-[#083267] selection:text-white flex flex-col justify-between">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#083267]/10 px-3 sm:px-6 md:px-8 py-2.5 sm:py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#083267]/20 bg-white text-[#083267] hover:bg-[#f4f7fb] transition-all cursor-pointer shadow-sm active:scale-95 shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>
              Back<span className="hidden sm:inline"> to Home</span>
            </span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="font-bold text-sm sm:text-lg text-[#083267] tracking-wide">
              PURE<span className="text-[10px] sm:text-xs align-top font-semibold">&copy;</span>
            </span>
          </div>

          <button
            onClick={() => navigate("/order-now")}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#083267] text-white hover:bg-[#0c4285] transition-all cursor-pointer shadow-sm active:scale-95 shrink-0"
          >
            <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Order Now</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-3 sm:px-6 md:px-8 py-6 sm:py-10 md:py-12 space-y-8 sm:space-y-12 md:space-y-16 flex-1">
        <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#083267] via-[#0c2e59] to-[#040e1b] text-white p-5 sm:p-8 md:p-12 shadow-xl">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] sm:text-xs font-semibold text-blue-200">
              <Droplets className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-400" />
              <span>Pure Packaged Drinking Water</span>
            </div>
            <h1 className="text-xl sm:text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Unmatched Purity in Every Single Drop
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
              At Pure, we are committed to delivering premium quality, mineral-balanced, and thoroughly purified drinking water. Using our purification technology, we make sure every drop you drink is safe, refreshing, and healthy.
            </p>
            <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => navigate("/order-now")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white text-[#083267] hover:bg-slate-100 transition-all cursor-pointer shadow-md active:scale-95"
              >
                <Package className="w-4 h-4" />
                <span>Place an Order</span>
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-4 sm:space-y-6">
          <div className="text-center space-y-1.5 sm:space-y-2">
            <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-[#083267]">
              Why Choose Pure Water?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mx-auto px-2">
              Engineered with advanced purification processes that prioritize your health and well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 md:gap-6">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#083267]/10 p-4 sm:p-5 md:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#083267]/10 text-[#083267] flex items-center justify-center">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-[#083267]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4 sm:space-y-6">
          <div className="text-center space-y-1.5 sm:space-y-2">
            <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-[#083267]">
              Visit Us & Contact
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mx-auto px-2">
              Find our plant and distribution center or reach out to us directly for bulk orders and subscriptions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-[#083267] text-white rounded-2xl p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 shadow-md flex flex-col justify-between">
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white">Get in Touch</h3>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                    Have inquiries or need water delivery for your event or office?
                  </p>
                </div>

                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-slate-200">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <MapPin className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-semibold text-white">Plant Location</p>
                      <p className="text-slate-300 text-xs mt-0.5 leading-relaxed break-words">
                        Dev Neer Water Plant, Bhajour, Jamui, Bihar, 811307
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <Phone className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-semibold text-white">Customer Support</p>
                      <p className="text-slate-300 text-xs mt-0.5">+91 9899966982 <br /> +91 7282004469</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <Mail className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-semibold text-white">Email Address</p>
                      <p className="text-slate-300 text-xs mt-0.5 break-all">support@purewater.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <Clock className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-semibold text-white">Working Hours</p>
                      <p className="text-slate-300 text-xs mt-0.5">
                        Mon - Sun : 7:00 AM - 9:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3.5 sm:pt-4 border-t border-white/15">
                <p className="text-[11px] sm:text-xs text-slate-300">
                  Daily Doorstep Delivery Available Across City Limits.
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white rounded-2xl border border-[#083267]/15 p-3 sm:p-4 shadow-sm min-h-[280px] sm:min-h-[340px] md:min-h-[380px] flex flex-col">
              <div className="flex items-center justify-between pb-2.5 sm:pb-3 px-1 sm:px-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#083267]" />
                  <span className="font-bold text-xs sm:text-base text-[#083267]">
                    Location Map
                  </span>
                </div>
                <span className="text-[11px] sm:text-xs text-slate-400">Google Maps</span>
              </div>

              <div className="relative flex-1 w-full mt-2.5 sm:mt-3 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 min-h-[220px] sm:min-h-[260px] flex items-center justify-center">
                <iframe
                  title="Pure Water Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3617.4522692549526!2d86.21038437471894!3d24.95072264164097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f22b003f7c8cfd%3A0x7d5a90b83ed4ecf!2sDev%20neer%20water%20plant!5e0!3m2!1sen!2sin!4v1788483119996!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full absolute inset-0"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#083267]/10 bg-white py-4 sm:py-6 px-3 text-center text-[11px] sm:text-xs text-slate-500">
        <p>&copy; Pure Packaged Drinking Water.</p>
      </footer>
    </div>
  );
};

export default AboutUs;