import { ArrowRight, Code, Users, Zap, Target, CheckCircle2, Terminal, Play, Star, Globe, Sparkles, Rocket } from 'lucide-react';

const Hero = () => {
  const showStats = false; 

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden bg-[#030014] font-sans selection:bg-purple-500/30">
      
      {/* ==================== BACKGROUND ==================== */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#030014] via-[#0a0520] to-[#030014] -z-20" />
      
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10 animate-[pulse_4s_ease-in-out_infinite]" />
      
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[150px] -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[150px] -z-10 animate-pulse delay-700" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-500/10 rounded-full blur-[180px] -z-10" />

      {/* Floating Particles */}
      <div className="absolute inset-0 -z-10">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-ping"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${2 + Math.random() * 3}s`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: 0.3 + Math.random() * 0.5
            }}
          />
        ))}
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* ==================== LEFT COLUMN ==================== */}
          <div className="max-w-2xl">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 hover:bg-white/10 transition-colors cursor-default">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                NEXT-GEN IT SOLUTIONS
              </span>
            </div>
            
            {/* HUGE Bold Headline */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-[0.95]">
              WE BUILD<br />
              <span className="relative inline-block mt-2">
                <span className="absolute inset-0 blur-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 opacity-50 animate-pulse"></span>
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">
                  DIGITAL<br/>EMPIRES
                </span>
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-lg font-medium">
              A squad of <span className="text-cyan-400 font-bold">6 elite developers</span> crafting high-performance web & mobile apps. Zero outsourcing. 100% code ownership.
            </p>
            
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-10">
              {['React', 'Node.js', 'Python', 'Flutter', 'AWS', 'PostgreSQL'].map((tech, i) => (
                <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-slate-300 hover:bg-purple-500/20 hover:border-purple-500/50 hover:text-white transition-all cursor-default">
                  {tech}
                </span>
              ))}
            </div>
            
            {/* CTA Buttons - Margin adjusted dynamically */}
            <div className={`flex flex-col sm:flex-row gap-4 ${showStats ? 'mb-12' : 'mb-0'}`}>
              <a 
                href="#contact" 
                className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl hover:scale-105 shadow-[0_0_40px_rgba(168,85,247,0.5)] hover:shadow-[0_0_60px_rgba(168,85,247,0.8)]"
              >
                <Rocket className="mr-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                Launch Your Project
              </a>
            </div>
            
            {/* Trust Stats - Render only if showStats is true */}
            {showStats && (
              <div className="flex flex-wrap items-center gap-8 border-t border-white/10 pt-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div>
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">15+</div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Years Exp</div>
                </div>
                <div className="w-px h-10 bg-white/10"></div>
                <div>
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">50+</div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Projects Done</div>
                </div>
                <div className="w-px h-10 bg-white/10"></div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">5.0 Client Rating</div>
                </div>
              </div>
            )}
          </div>
          
          {/* ==================== RIGHT COLUMN - 3D MOCKUP ==================== */}
          <div className="relative hidden lg:block perspective-1000">
            
            {/* Floating Neon Card 1 */}
            <div className="absolute -top-8 -right-8 z-30 bg-[#130b2b]/90 backdrop-blur-xl p-4 rounded-2xl border border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.3)] animate-[bounce_4s_infinite]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-purple-300 font-semibold">Status</div>
                  <div className="text-sm font-bold text-white">Fully Deployed</div>
                </div>
              </div>
            </div>

            {/* Main Code Window */}
            <div className="relative z-10 bg-[#0d0d12]/90 backdrop-blur-2xl rounded-2xl border border-white/10 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.8)] transform rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-0 transition-transform duration-700">
              
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 animate-[pulse_2s_ease-in-out_infinite]" />

              <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 bg-white/5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <Terminal className="w-3.5 h-3.5 text-purple-400" /> main.tsx
                </div>
              </div>
              
              <div className="p-6 font-mono text-sm leading-relaxed">
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">1</span>
                  <span className="text-pink-400">import</span> <span className="text-white">&#123; <span className="text-cyan-300">Future</span> &#125;</span> <span className="text-pink-400">from</span> <span className="text-green-400">'@auspicious/core'</span>;
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">2</span>
                  <span>&nbsp;</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">3</span>
                  <span className="text-pink-400">const</span> <span className="text-yellow-300">build</span> = () =&gt; &#123;
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">4</span>
                  <span className="pl-4"><span className="text-pink-400">return</span> (</span>
                </div>
                <div className="flex bg-purple-500/10 -mx-6 px-6 border-l-2 border-purple-500">
                  <span className="text-slate-600 w-8 select-none">5</span>
                  <span className="pl-4">&lt;<span className="text-yellow-300">ScalableApp</span></span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">6</span>
                  <span className="pl-8"><span className="text-cyan-300">performance</span>=<span className="text-green-400">"100%"</span></span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">7</span>
                  <span className="pl-8"><span className="text-cyan-300">scalability</span>=<span className="text-green-400">"infinite"</span> /&gt;</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">8</span>
                  <span className="pl-4">);</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 w-8 select-none">9</span>
                  <span>&#125;;</span>
                </div>
              </div>

              <div className="px-5 py-3 bg-[#0d0d12] border-t border-white/5 flex items-center text-xs font-mono">
                <span className="text-green-400 mr-2">➜</span> 
                <span className="text-slate-400">Build <span className="text-green-400">successful</span> in <span className="text-white font-bold">0.8s</span></span>
              </div>
            </div>
            
            {/* Floating Neon Card 2 */}
            <div className="absolute -bottom-8 -left-8 z-30 bg-[#130b2b]/90 backdrop-blur-xl p-4 rounded-2xl border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.3)] animate-[bounce_5s_infinite_reverse]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-cyan-300 font-semibold">Performance</div>
                  <div className="text-sm font-bold text-white">99.9% Uptime</div>
                </div>
              </div>
            </div>

            {/* Big Glow Behind Window */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-purple-500/30 to-cyan-500/30 rounded-full blur-3xl -z-10 animate-pulse" />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;