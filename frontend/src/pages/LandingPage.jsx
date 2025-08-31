import { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, PlayCircle, ArrowRight, Store, TrendingUp, Calculator, Package, Users, BarChart3, ScanLine, CreditCard, Settings, Home, Star } from 'lucide-react';
import LoginRegisterModal from '../components/auth/LoginRegisterModal'; // Notun modal import kora holo

const LandingPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Animation variants for Framer Motion
  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } },
  };

  const slideUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay } },
  });

  return (
    <>
      <LoginRegisterModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <div className="bg-white text-gray-900">
        {/* Header */}
        <motion.header variants={fadeIn} initial="hidden" animate="visible" className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center">
                <div className="bg-blue-500 text-white px-3 py-2 rounded-lg font-semibold text-lg tracking-tight">SD</div>
                <span className="ml-3 font-semibold text-xl text-gray-900 tracking-tight">SmartDukaan</span>
              </div>
              <button onClick={() => setIsModalOpen(true)} className="bg-blue-500 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-600 hover:shadow-sm transition-colors duration-200">
                Login
              </button>
            </div>
          </div>
        </motion.header>

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-blue-50/60 to-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <motion.h1 variants={slideUp()} initial="hidden" animate="visible" className="text-4xl lg:text-5xl font-semibold text-gray-900 tracking-tight mb-6">
                  Aapke Dukaan Ka <span className="text-blue-500">Digital Saathi</span>
                </motion.h1>
                <motion.p variants={slideUp(0.1)} initial="hidden" animate="visible" className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed">
                  Billing, inventory aur staff salary — sab kuch simple mobile app se. Aaj hi shuru kijiye aur apni dukaan ko smart banaiye.
                </motion.p>
                <motion.div variants={slideUp(0.2)} initial="hidden" animate="visible" className="flex flex-col sm:flex-row gap-4">
                  <button onClick={() => setIsModalOpen(true)} className="bg-blue-500 text-white px-7 py-3.5 rounded-lg font-medium text-base hover:bg-blue-600 hover:shadow-sm transition-colors duration-200 inline-flex items-center justify-center">
                    <Rocket className="w-5 h-5 mr-2" />
                    Get Started for Free
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-7 py-3.5 rounded-lg font-medium text-base hover:border-gray-400 hover:bg-gray-50 transition-colors duration-200 inline-flex items-center justify-center">
                    <PlayCircle className="w-5 h-5 mr-2" />
                    Demo देखें
                  </button>
                </motion.div>
              </div>
              {/* Mobile App Mockup */}
              <motion.div variants={slideUp(0.3)} initial="hidden" animate="visible" className="flex justify-center">
                <div className="relative w-[260px] sm:w-[300px] aspect-[9/19]">
                  <div className="absolute inset-0 bg-gray-900 rounded-[2rem] p-2 shadow-2xl border border-gray-800/70">
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-800/90 rounded-full"></div>
                    <div className="relative bg-white rounded-[1.6rem] h-full overflow-hidden flex flex-col">
                      <div className="px-4 pt-6 pb-3 border-b border-gray-200 flex items-center justify-between">
                        <div className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center"><Store className="w-4 h-4 text-blue-600" strokeWidth={1.5} /></div><span className="text-sm font-medium text-gray-700">SmartDukaan</span></div>
                        <span className="text-xs text-gray-500">12:45</span>
                      </div>
                      <div className="p-4 space-y-4 overflow-y-auto">
                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2"><span className="text-xs text-gray-600">Aaj Ki Bikri</span><div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center"><TrendingUp className="w-4 h-4 text-emerald-600" strokeWidth={1.5} /></div></div>
                          <div className="text-2xl font-semibold text-gray-900">₹2,850</div>
                          <div className="text-xs text-emerald-600 mt-1">+15% kal se</div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="border border-gray-200 rounded-xl p-3"><div className="flex items-center gap-2 mb-1.5"><div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center"><Calculator className="w-4 h-4 text-blue-600" strokeWidth={1.5} /></div><span className="text-xs text-gray-600">Bills</span></div><div className="text-lg font-semibold text-gray-900">42</div></div>
                          <div className="border border-gray-200 rounded-xl p-3"><div className="flex items-center gap-2 mb-1.5"><div className="w-7 h-7 bg-emerald-100 rounded-lg flex items-center justify-center"><Package className="w-4 h-4 text-emerald-600" strokeWidth={1.5} /></div><span className="text-xs text-gray-600">Low Stock</span></div><div className="text-lg font-semibold text-amber-600">3</div></div>
                        </div>
                        <div className="border border-gray-200 rounded-xl p-3"><div className="flex items-center gap-2 mb-1.5"><div className="w-7 h-7 bg-purple-100 rounded-lg flex items-center justify-center"><Users className="w-4 h-4 text-purple-600" strokeWidth={1.5} /></div><span className="text-xs text-gray-600">Staff Salary</span></div><div className="flex items-center justify-between"><span className="text-sm text-gray-700">Due this week</span><span className="text-sm font-medium text-gray-900">₹5,200</span></div></div>
                      </div>
                      <div className="border-t border-gray-200 p-3 flex items-center justify-around mt-auto">
                        <Home className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
                        <ScanLine className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                        <CreditCard className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                        <Settings className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute right-[-2px] top-20 w-0.5 h-10 bg-gray-700 rounded"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={slideUp()} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 tracking-tight mb-4">Aapki Dukaan के लिए सब कुछ</h2>
              <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">Simple aur powerful tools जो आपकी daily business needs को पूरा करते हैं</p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <motion.div variants={slideUp(0.1)} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6"><Calculator className="w-6 h-6 text-blue-600" /></div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy Billing</h3>
                <p className="text-gray-600 text-sm">Fast billing, automatic calculation और instant receipt generation.</p>
              </motion.div>
              <motion.div variants={slideUp(0.2)} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white rounded-xl p-8 border border-gray-200 hover:border-emerald-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6"><Package className="w-6 h-6 text-emerald-600" /></div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Inventory Management</h3>
                <p className="text-gray-600 text-sm">Stock tracking, low stock alerts और easy reorder suggestions.</p>
              </motion.div>
              <motion.div variants={slideUp(0.3)} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white rounded-xl p-8 border border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6"><Users className="w-6 h-6 text-purple-600" /></div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Staff Salary</h3>
                <p className="text-gray-600 text-sm">Attendance, salary calculation और payout reminders ek jagah.</p>
              </motion.div>
              <motion.div variants={slideUp(0.4)} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white rounded-xl p-8 border border-gray-200 hover:border-amber-200 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-6"><BarChart3 className="w-6 h-6 text-amber-600" /></div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sales Reports</h3>
                <p className="text-gray-600 text-sm">Daily/Monthly reports, profit analysis और simple insights.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-gray-50 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={slideUp()} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 tracking-tight mb-4">कैसे काम करता है?</h2>
              <p className="text-lg lg:text-xl text-gray-600">सिर्फ 3 simple steps में अपनी dukaan को digital बनाएं</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div variants={slideUp(0.1)} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-semibold">1</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Register Your Shop</h3>
                <p className="text-gray-600 text-sm">Basic details भरें और account बनाएं.</p>
              </motion.div>
              <motion.div variants={slideUp(0.2)} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center">
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-semibold">2</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Add Products</h3>
                <p className="text-gray-600 text-sm">Products add करें या हमारी ready catalog use करें.</p>
              </motion.div>
              <motion.div variants={slideUp(0.3)} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center">
                <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-semibold">3</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Start Selling</h3>
                <p className="text-gray-600 text-sm">Billing शुरू करें और sales को track करें.</p>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={slideUp()} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 tracking-tight mb-4">दूसरे दुकानदार क्या कहते हैं</h2>
              <p className="text-lg lg:text-xl text-gray-600">हजारों shop owners पहले से ही SmartDukaan पर भरोसा करते हैं</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Testimonial Cards */}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-blue-600 py-16">
          <motion.div variants={slideUp()} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-semibold text-white tracking-tight mb-4">आज ही शुरू करें अपना Digital Journey</h2>
            <p className="text-lg lg:text-xl text-blue-100 mb-8">Free trial में सभी features try करें — कोई commitment नहीं</p>
            <button onClick={() => setIsModalOpen(true)} className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-base hover:bg-gray-50 hover:shadow-sm transition-colors duration-200 inline-flex items-center">
              <ArrowRight className="w-5 h-5 mr-2" />
              Get Started for Free
            </button>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
              <p>© 2024 SmartDukaan. सभी अधिकार सुरक्षित।</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default LandingPage;
