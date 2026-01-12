
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Rocket, 
  Shield, 
  Zap, 
  BarChart3, 
  ChevronRight, 
  Star, 
  Menu, 
  X, 
  ArrowRight,
  Sparkles,
  Layout,
  Cpu,
  RefreshCw,
  Terminal,
  MousePointer2,
  Send,
  Wand2
} from 'lucide-react';
import { generateMarketingCopy } from './services/geminiService';
import { GenerationResult } from './types';

// Components
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-panel py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-2 font-jakarta font-bold text-2xl tracking-tight"
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Cpu className="text-white w-6 h-6" />
          </div>
          <span>Nexus<span className="text-indigo-500">AI</span></span>
        </motion.div>

        {/* Desktop Menu - AI Demo removed */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <button className="bg-white text-black px-5 py-2.5 rounded-full font-bold hover:bg-slate-200 transition-all active:scale-95">
            Get Started
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu - AI Demo removed */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800"
          >
            <div className="flex flex-col p-6 space-y-4">
              <a href="#features" onClick={() => setIsOpen(false)}>Features</a>
              <a href="#pricing" onClick={() => setIsOpen(false)}>Pricing</a>
              <button className="bg-indigo-600 text-white p-3 rounded-xl font-bold">Start Free Trial</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-600/20 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border border-slate-800 text-xs font-bold tracking-widest text-indigo-400 mb-6 uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next Generation Platform</span>
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-jakarta font-extrabold tracking-tight mb-8 leading-[1.1]">
            Build Faster with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-white to-cyan-400">
              Nexus Intelligence
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-10 leading-relaxed">
            The all-in-one operating system for modern startups. Orchestrate your data, automate workflows, and scale globally without breaking a sweat.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600 rounded-full font-bold text-lg hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 group">
              Start Your Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 glass-panel rounded-full font-bold text-lg border-slate-700 hover:bg-slate-800/50 transition-all">
              Watch Demo Video
            </button>
          </div>
        </motion.div>

        {/* Hero Image/Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 relative"
        >
          <div className="relative glass-panel rounded-2xl p-2 md:p-4 border-slate-800 overflow-hidden glow-shadow">
            <img 
              src="https://picsum.photos/seed/saas-dashboard/1600/900" 
              alt="NexusAI Dashboard" 
              className="rounded-xl w-full h-auto grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, index }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="glass-panel p-8 rounded-3xl border-slate-800/50 group hover:border-indigo-500/50 transition-all duration-500"
  >
    <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
      <Icon className="w-7 h-7" />
    </div>
    <h3 className="text-xl font-bold mb-3 font-jakarta">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{description}</p>
  </motion.div>
);

const Features = () => {
  const features = [
    { icon: Zap, title: "Hyper-Performance", description: "Edge computing infrastructure ensures sub-50ms latency for all your global users." },
    { icon: Shield, title: "Enterprise Grade", description: "SOC2 Type II compliant with end-to-end encryption for every byte of data." },
    { icon: RefreshCw, title: "Auto-Scale", description: "Intelligent horizontal scaling that grows with your traffic, seamlessly." },
    { icon: Layout, title: "Customizable UI", description: "Modular design system that adapts to your brand identity with zero code." },
    { icon: BarChart3, title: "Deep Analytics", description: "Real-time insights powered by vector search and automated anomaly detection." },
    { icon: Rocket, title: "Instant Deploy", description: "Go from local dev to global production with a single git push command." }
  ];

  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-jakarta font-bold mb-6">Designed for Scale</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">NexusAI provides the core infrastructure you need to build robust products without managing complex backend architectures.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => <FeatureCard key={i} {...f} index={i} />)}
        </div>
      </div>
    </section>
  );
};

const AIDemo = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input || loading) return;
    setLoading(true);
    try {
      const data = await generateMarketingCopy(input);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="generator" className="py-32 px-6 relative overflow-hidden bg-[#020617]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-indigo-500/40"
          >
            <Sparkles className="text-white w-8 h-8" />
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-jakarta font-extrabold mb-6">Magic Copy Generator</h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            Describe your project, and let our integrated Gemini AI generate a high-converting landing page headline for you instantly.
          </p>

          {/* New Streamlined Magic Bar */}
          <form onSubmit={handleGenerate} className="w-full max-w-2xl relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-focus-within:opacity-100"></div>
            <div className="relative glass-panel rounded-2xl flex items-center p-2 bg-slate-950/80 border-slate-800">
              <Wand2 className="ml-4 text-indigo-400 w-5 h-5" />
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe what you're building..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-white px-4 py-3 text-lg placeholder:text-slate-600"
              />
              <button 
                type="submit"
                disabled={loading || !input}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed p-3 rounded-xl transition-all active:scale-95"
              >
                {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>
          </form>
        </div>

        {/* Centered Preview Stage */}
        <div className="mt-12">
          <div className="glass-panel rounded-[32px] border-slate-800/80 overflow-hidden flex flex-col bg-slate-950/40 shadow-2xl">
            {/* Browser Header Mock */}
            <div className="bg-slate-900/80 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="bg-slate-950 px-6 py-1 rounded-full text-[10px] text-slate-500 font-mono tracking-wider border border-slate-800">
                PREVIEW.NEXUS-AI.CLOUD
              </div>
              <div className="w-8" /> {/* Spacer */}
            </div>

            <div className="min-h-[400px] p-8 md:p-16 flex flex-col justify-center relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-fixed">
              <AnimatePresence mode="wait">
                {result ? (
                  <motion.div 
                    key="result"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center"
                  >
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="inline-block px-4 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-8"
                    >
                      AI Generated Preview
                    </motion.div>
                    <h1 className="text-4xl md:text-6xl font-jakarta font-extrabold mb-8 leading-[1.1] text-white">
                      {result.headline}
                    </h1>
                    <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                      {result.subheadline}
                    </p>
                    <button className="px-10 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-white/5">
                      {result.cta}
                    </button>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center flex flex-col items-center"
                  >
                    <div className="w-24 h-24 border-2 border-dashed border-slate-800 rounded-3xl flex items-center justify-center mb-8 bg-slate-900/20">
                      <Layout className="w-10 h-10 text-slate-700" />
                    </div>
                    <p className="text-slate-500 font-medium text-lg">Input your project context above</p>
                    <p className="text-slate-700 text-sm mt-3 uppercase tracking-widest font-bold">Awaiting neural commands</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Loading state overlay */}
              {loading && (
                <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-20">
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      <div className="w-20 h-20 border-4 border-indigo-500/10 border-t-indigo-500 rounded-full animate-spin" />
                      <Sparkles className="absolute inset-0 m-auto text-indigo-400 w-8 h-8 animate-pulse" />
                    </div>
                    <p className="mt-6 text-indigo-400 font-bold tracking-[0.2em] text-sm uppercase animate-pulse">Orchestrating Vision...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    { name: "Starter", price: "$0", features: ["Up to 3 projects", "Basic analytics", "Community support", "Edge delivery"], cta: "Get Started Free" },
    { name: "Pro", price: "$49", features: ["Unlimited projects", "Advanced AI tools", "Priority 24/7 support", "Custom domains"], cta: "Start 14-day Trial", highlight: true },
    { name: "Enterprise", price: "Custom", features: ["SLA guarantees", "Dedicated account manager", "Custom contracts", "Compliance vault"], cta: "Contact Sales" }
  ];

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-jakarta font-bold mb-6">Simple, Transparent Pricing</h2>
          <p className="text-slate-400">Scale your business without worrying about hidden fees or usage spikes.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className={`p-10 rounded-[40px] border transition-all ${p.highlight ? 'bg-indigo-600 border-indigo-500 shadow-2xl shadow-indigo-500/20' : 'glass-panel border-slate-800'}`}
            >
              <h3 className="text-xl font-bold mb-2">{p.name}</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-extrabold font-jakarta">{p.price}</span>
                {p.price !== 'Custom' && <span className="ml-2 text-sm opacity-70">/mo</span>}
              </div>
              <ul className="space-y-4 mb-10">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${p.highlight ? 'bg-indigo-400' : 'bg-slate-800 text-indigo-400'}`}>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                    <span className={p.highlight ? 'text-white' : 'text-slate-400'}>{f}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${p.highlight ? 'bg-white text-indigo-600 hover:bg-slate-100 shadow-xl' : 'bg-slate-800 text-white hover:bg-slate-700'}`}>
                {p.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 px-6 border-t border-slate-900 bg-slate-950">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
      <div className="max-w-xs">
        <div className="flex items-center space-x-2 font-jakarta font-bold text-2xl mb-6">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Cpu className="text-white w-5 h-5" />
          </div>
          <span>Nexus<span className="text-indigo-500">AI</span></span>
        </div>
        <p className="text-slate-500 leading-relaxed">
          Building the foundation for the next generation of digital products. Empowering developers since 2024.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Product</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">API Reference</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Security</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Company</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact</a></li>
          </ul>
        </div>
        <div className="hidden sm:block">
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Legal</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-900 flex justify-between items-center text-slate-600 text-xs uppercase tracking-widest">
      <p>© 2024 NexusAI Inc. All rights reserved.</p>
      <div className="flex space-x-6">
        <a href="#" className="hover:text-white transition-colors">Twitter</a>
        <a href="#" className="hover:text-white transition-colors">GitHub</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <AIDemo />
      <Pricing />
      
      {/* Testimonial Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-indigo-600/10 blur-[100px] rounded-full" />
          <div className="text-center mb-16">
            <h2 className="text-3xl font-jakarta font-bold mb-4">Loved by teams worldwide</h2>
            <div className="flex items-center justify-center gap-1 text-yellow-500">
              <Star className="fill-current w-5 h-5" />
              <Star className="fill-current w-5 h-5" />
              <Star className="fill-current w-5 h-5" />
              <Star className="fill-current w-5 h-5" />
              <Star className="fill-current w-5 h-5" />
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="glass-panel p-8 rounded-3xl relative">
                <p className="text-slate-300 italic mb-6 leading-relaxed">
                  "NexusAI transformed how our engineering team operates. We reduced our infra costs by 40% in just two weeks of migration."
                </p>
                <div className="flex items-center gap-4">
                  <img src={`https://picsum.photos/seed/${item}/100/100`} className="w-12 h-12 rounded-full border-2 border-indigo-500/50" />
                  <div>
                    <p className="font-bold">Alex Rivera</p>
                    <p className="text-xs text-slate-500">CTO @ InnovateFlow</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[50px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-indigo-500/20">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-6xl font-jakarta font-extrabold text-white mb-8">Ready to evolve?</h2>
            <p className="text-indigo-100 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              Join 10,000+ developers building the future of the web with NexusAI. Start your 30-day free trial today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-700 rounded-full font-bold text-lg hover:bg-slate-100 transition-all">
                Get Started Now
              </button>
              <button className="w-full sm:w-auto px-10 py-5 border border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                Book a Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
