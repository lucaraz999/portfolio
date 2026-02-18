
import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { Counter } from './components/Counter';
import { PROJECTS, SERVICES, REASONS, CLIENTS } from './constants';
import { VideoProject } from './types';
import { Instagram, Mail, Scissors, Play, Music, Zap, Layers, MessageSquare, ArrowRight, TrendingUp, Cpu, Award, X, Globe, AlertCircle, CheckCircle2, Upload, Lock, FileVideo, Trash2 } from 'lucide-react';
import { db } from './firebase';
import { collection, query, where, getDocs, addDoc, deleteDoc, doc, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { auth } from './firebase';

const App: React.FC = () => {
  const [liveViews, setLiveViews] = useState(6234192);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeVideo, setActiveVideo] = useState<VideoProject | null>(null);

  // Upload & Auth State
  const [uploadedVideos, setUploadedVideos] = useState<any[]>([]);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [accessCode, setAccessCode] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [showAuthInput, setShowAuthInput] = useState(false);

  // Fetch videos when a project is active
  useEffect(() => {
    if (!activeVideo) {
      setUploadedVideos([]);
      setIsAuthorized(false);
      setShowAuthInput(false);
      setAccessCode('');
      return;
    }

    const q = query(
      collection(db, 'project_uploads'),
      where('projectId', '==', activeVideo.id),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const videos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUploadedVideos(videos);
    });

    return () => unsubscribe();
  }, [activeVideo]);

  useEffect(() => {
    signInAnonymously(auth).catch(console.error);
  }, []);

  const handleAuth = () => {
    if (accessCode === 'ClipForMe67') {
      setIsAuthorized(true);
      setShowAuthInput(false);
      setAccessCode('');
    } else {
      alert('Incorrect Access Code');
    }
  };

  /* 
   * CLOUDINARY CONFIGURATION
   * Please replace these values with your actual Cloudinary details.
   * Preset must be set to 'Unsigned' in Cloudinary Settings -> Upload.
   */
  const CLOUD_NAME = 'do4ed8qvh';
  const UPLOAD_PRESET = 'videos';

  const handleFileUpload = async () => {
    if (!uploadFile || !activeVideo) return;



    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', uploadFile);
      formData.append('upload_preset', UPLOAD_PRESET);
      formData.append('folder', `portfolio/${activeVideo.id}`); // Optional: organize by project

      const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Upload failed');
      }

      // Save metadata to Firestore (same as before)
      await addDoc(collection(db, 'project_uploads'), {
        projectId: activeVideo.id,
        videoUrl: data.secure_url, // Cloudinary URL
        title: uploadFile.name.replace(/\.[^/.]+$/, ""),
        width: data.width,
        height: data.height,
        createdAt: Timestamp.now(),
        type: 'video/mp4' // Cloudinary converts/handles types well
      });

      setUploadFile(null);
      setIsUploading(false);
    } catch (error) {
      console.error("Upload failed", error);
      setIsUploading(false);
      alert(`Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleDelete = async (videoId: string) => {
    if (!confirm('Are you sure you want to delete this video?')) return;
    try {
      await deleteDoc(doc(db, 'project_uploads', videoId));
    } catch (error) {
      console.error("Delete failed", error);
      alert("Only admins can delete videos.");
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViews(prev => prev + Math.floor(Math.random() * 5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const categories = ['All', 'Talking Head', 'Viral', 'Other'];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  const getIcon = (name: string) => {
    const iconClass = "w-5 h-5 text-blue-500";
    switch (name) {
      case 'Scissors': return <Scissors className={iconClass} />;
      case 'Layers': return <Layers className={iconClass} />;
      case 'Zap': return <Zap className={iconClass} />;
      case 'Music': return <Music className={iconClass} />;
      default: return <Play className={iconClass} />;
    }
  };

  // Marquee list creator (doubling the list for seamless loop)
  const marqueeItems = [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS];

  return (
    <div className="min-h-screen selection:bg-blue-500/20">
      <Navbar />

      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setActiveVideo(null)}></div>
          <div className="relative w-full max-w-6xl h-[80vh] glass-card rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 flex flex-col">

            {/* Header */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/40">
              <div>
                <h3 className="text-2xl font-bold text-white">{activeVideo.title}</h3>
                <p className="text-sm text-gray-400 uppercase tracking-widest">{activeVideo.category}</p>
              </div>
              <div className="flex items-center gap-4">
                {!isAuthorized ? (
                  <button
                    onClick={() => setShowAuthInput(!showAuthInput)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-xs font-bold uppercase tracking-widest transition-all"
                  >
                    <Lock size={14} /> Admin Access
                  </button>
                ) : (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest">
                    <CheckCircle2 size={14} /> Authorized
                  </div>
                )}
                <button
                  className="p-2 rounded-full glass-card hover:bg-white/10 transition-colors"
                  onClick={() => setActiveVideo(null)}
                >
                  <X className="text-white" size={24} />
                </button>
              </div>
            </div>

            {/* Auth Input Overlay */}
            {showAuthInput && !isAuthorized && (
              <div className="absolute top-20 right-6 z-50 p-4 glass-card rounded-xl border border-white/10 shadow-xl animate-in fade-in slide-in-from-top-2">
                <p className="text-xs text-gray-400 mb-2 font-bold uppercase">Enter Access Code</p>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value)}
                    className="bg-black/50 border border-white/20 rounded px-3 py-1 text-white text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Code..."
                  />
                  <button
                    onClick={handleAuth}
                    className="bg-blue-500 hover:bg-blue-600 text-white chat-px-3 py-1 rounded text-xs font-bold"
                  >
                    OK
                  </button>
                </div>
              </div>
            )}

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">

              {/* Featured Video (original one from constants) */}
              {activeVideo.videoUrl && (
                <div className="mb-12">
                  <h4 className="text-lg font-bold mb-4 text-gray-300">Featured Project</h4>
                  <div className="aspect-video w-full rounded-2xl overflow-hidden glass-card border border-white/10">
                    <iframe
                      className="w-full h-full"
                      src={`${activeVideo.videoUrl}`}
                      title={activeVideo.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}

              {/* Uploaded Videos Gallery */}
              <div>
                <div className="flex justify-between items-end mb-6">
                  <h4 className="text-lg font-bold text-gray-300">Project Gallery</h4>

                  {/* Upload UI (Only if Authorized) */}
                  {isAuthorized && (
                    <div className="flex items-center gap-4">
                      <input
                        type="file"
                        id="video-upload"
                        accept="video/*"
                        className="hidden"
                        onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                      />
                      {!uploadFile ? (
                        <label
                          htmlFor="video-upload"
                          className="cursor-pointer flex items-center gap-2 px-5 py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-widest transition-all shadow-lg hover:shadow-blue-500/25"
                        >
                          <Upload size={16} /> Upload Video
                        </label>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-gray-400 truncate max-w-[150px]">{uploadFile.name}</span>
                          <button
                            onClick={handleFileUpload}
                            disabled={isUploading}
                            className="flex items-center gap-2 px-5 py-2 rounded-full bg-green-500 hover:bg-green-600 text-white text-xs font-bold uppercase tracking-widest transition-all"
                          >
                            {isUploading ? 'Uploading...' : 'Confirm Upload'}
                          </button>
                          <button onClick={() => setUploadFile(null)} className="p-1 hover:text-red-400"><X size={16} /></button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Grid */}
                {uploadedVideos.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {uploadedVideos.map((vid) => {
                      const isVertical = vid.height > vid.width;
                      return (
                        <div
                          key={vid.id}
                          className={`group relative ${isVertical ? 'aspect-[9/16]' : 'aspect-video'} bg-black/40 rounded-xl overflow-hidden border border-white/5 hover:border-blue-500/50 transition-all`}
                        >
                          <video
                            src={vid.videoUrl}
                            className="w-full h-full object-cover"
                            controls
                            playsInline
                            preload="metadata"
                          />
                          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent pointer-events-none">
                            <p className="text-sm font-bold text-white truncate">{vid.title}</p>
                          </div>

                          {/* Delete Button (Only if Authorized) */}
                          {isAuthorized && (
                            <button
                              onClick={() => handleDelete(vid.id)}
                              className="absolute top-2 right-2 p-2 rounded-full bg-red-500/80 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg"
                              title="Delete Video"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-white/10 rounded-3xl bg-white/[0.02]">
                    <div className="p-4 rounded-full bg-white/5 mb-4">
                      <FileVideo className="text-gray-500" size={32} />
                    </div>
                    <p className="text-gray-500 text-sm font-light">No additional videos uploaded yet.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 text-center overflow-hidden">
        <div className="absolute inset-0 hero-glow -z-10"></div>

        <div className="max-w-5xl mx-auto pt-20">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-card mb-12">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400">High-Performance Post-Production</span>
          </div>

          <h1 className="text-5xl md:text-[100px] font-extrabold tracking-tighter leading-[0.9] mb-12 text-glow">
            STOP LOSING ATTENTION.<br />
            <span className="text-blue-500">SCALE YOUR BRAND.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-16 leading-relaxed font-light">
            I help creators and businesses turn raw footage into high-retention assets that actually convert.
            Strategy-first editing that removes noise and moves the needle.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
            <a href="#portfolio" className="group w-full sm:w-auto px-10 py-5 bg-white text-black font-bold rounded-full transition-all flex items-center justify-center gap-3">
              View Case Studies <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="w-full sm:w-auto px-10 py-5 glass-card font-bold rounded-full transition-all flex items-center justify-center gap-3">
              Let's Chat <MessageSquare size={18} />
            </a>
          </div>

          {/* INFINITE MARQUEE */}
          <div className="w-full marquee-container overflow-hidden pt-12 border-t border-white/5">
            <div className="animate-marquee flex items-center gap-24 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              {marqueeItems.map((client, idx) => (
                <span
                  key={`${client.name}-${idx}`}
                  className="text-sm font-bold tracking-[0.3em] uppercase whitespace-nowrap"
                >
                  {client.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM AWARENESS SECTION */}
      <section id="problem" className="py-40 px-6 relative bg-white/[0.01]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <AlertCircle className="text-red-500/50 w-12 h-12" />
          </div>
          <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase text-blue-500 mb-8">The Challenge</h2>
          <p className="text-3xl md:text-5xl font-medium leading-[1.3] text-white tracking-tight mb-12">
            You spend hours filming. You put in the work. <br />
            <span className="text-gray-500">But the views don't come.</span>
          </p>
          <div className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl font-light leading-relaxed">
            People scroll past. Your message gets lost in the noise.
            It is frustrating because you know your content is valuable, but the structure is failing you.
            Standard editing doesn't work in a high-speed attention economy.
          </div>
        </div>
      </section>

      {/* 3. POSITIONING SECTION */}
      <section id="about" className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase text-blue-500 mb-8">My Approach</h2>
              <h3 className="text-5xl font-extrabold tracking-tighter mb-8 leading-tight">Editing is a business decision, <br /> not an art project.</h3>
              <p className="text-gray-400 text-lg mb-8 font-light leading-relaxed">
                Most editors just cut clips. I engineer retention.
                I don't focus on flashy effects that distract.
                I focus on clarity, pacing, and psychological triggers that keep eyes on the screen.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 className="text-blue-500 w-4 h-4" /></div>
                  <p className="text-gray-400 text-sm font-light">Structure built for maximum clarity.</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 className="text-blue-500 w-4 h-4" /></div>
                  <p className="text-gray-400 text-sm font-light">Pacing designed for audience retention.</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 mt-1"><CheckCircle2 className="text-blue-500 w-4 h-4" /></div>
                  <p className="text-gray-400 text-sm font-light">Results-driven post-production flow.</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-10 rounded-[40px] border-blue-500/10">
                <div className="text-4xl font-bold mb-2">1.5+</div>
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Years Expertise</div>
              </div>
              <div className="glass-card p-10 rounded-[40px] border-blue-500/10">
                <div className="text-4xl font-bold mb-2">6.2M+</div>
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Views Generated</div>
              </div>
              <div className="glass-card p-10 rounded-[40px] border-blue-500/10 sm:col-span-2">
                <div className="text-4xl font-bold mb-2">Pro</div>
                <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">DaVinci Resolve Workflow</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROOF SECTION (Why Work With Me) */}
      <section id="why-me" className="py-40 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-extrabold tracking-tighter mb-4 text-glow">Why Work With Me?</h2>
            <p className="text-gray-500 text-lg uppercase tracking-widest text-[11px] font-bold">Strategic Edge in Every Frame</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REASONS.map((reason, idx) => (
              <div key={idx} className="glass-card p-12 rounded-[40px] border-white/5 group">
                <div className="mb-10 w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  {idx === 0 ? <TrendingUp size={20} className="text-blue-500" /> : idx === 1 ? <Cpu size={20} className="text-blue-500" /> : <Award size={20} className="text-blue-500" />}
                </div>
                <h3 className="text-2xl font-bold mb-6 tracking-tight">{reason.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light mb-10">{reason.description}</p>
                <div className="text-blue-500 font-bold text-lg tracking-tighter">{reason.metric}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS SECTION (Moved Up) */}
      <section id="process" className="py-40 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-extrabold tracking-tighter mb-4">The Workflow.</h2>
            <p className="text-gray-500 text-[11px] font-bold uppercase tracking-[0.3em]">Predictable. Reliable. Efficient.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-white/5 -z-10"></div>
            {[
              { step: '01', title: 'Audit', desc: 'We analyze your current content and identify retention bottlenecks.' },
              { step: '02', title: 'Strategy & Edit', desc: 'I apply psychological triggers and high-performance pacing.' },
              { step: '03', title: 'Review & Scale', desc: 'We review the data, optimize the flow, and scale your brand.' }
            ].map((p, i) => (
              <div key={i} className="glass-card p-10 rounded-[40px] text-center bg-black">
                <div className="text-blue-500 font-black text-4xl mb-6">{p.step}</div>
                <h4 className="text-xl font-bold mb-4">{p.title}</h4>
                <p className="text-gray-400 text-sm font-light leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO WORK (Moved Down) */}
      <section id="portfolio" className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-extrabold tracking-tighter mb-8">Selected Case Studies.</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${selectedCategory === cat
                    ? 'bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                    : 'glass-card text-gray-500 hover:text-white'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-[32px] overflow-hidden aspect-[9/16] bg-zinc-900/50 cursor-pointer border border-white/5 hover:border-blue-500/40 transition-all"
                onClick={() => setActiveVideo(project)}
              >
                {/* Image Removed - New Design */}
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black group-hover:from-blue-900/20 group-hover:to-zinc-900 transition-all duration-500"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center transition-all duration-500 group-hover:scale-105">
                  <div className="mb-6 w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shadow-2xl group-hover:bg-blue-500 group-hover:border-blue-400 transition-all duration-500">
                    <Play className="text-white/50 group-hover:text-white transition-colors" fill="currentColor" size={24} />
                  </div>

                  <h3 className="text-3xl md:text-4xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">{project.title}</h3>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold text-blue-500 tracking-[0.3em] uppercase">{project.category}</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{project.client}</span>
                  <ArrowRight size={16} className="text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section id="contact" className="py-40 px-6">
        <div className="max-w-4xl mx-auto glass-card p-20 rounded-[60px] text-center border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-500/10 blur-[100px] -z-10"></div>
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-10 leading-none">Ready to lead?</h2>
          <p className="text-gray-400 text-lg mb-16 max-w-xl mx-auto font-light">
            Secure your spot for premium post-production.
            Let’s find out if we are a fit for your brand growth.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:lucarazlaf@gmail.com" className="group px-12 py-5 bg-white text-black font-bold rounded-full hover:bg-blue-500 hover:text-white transition-all flex items-center gap-2">
              <Mail size={18} /> Write Me
            </a>
            <a href="https://www.whop.com/lucarlz" target="_blank" className="group px-12 py-5 glass-card font-bold rounded-full transition-all flex items-center gap-2">
              <Globe size={18} /> Whop: @lucarlz
            </a>
            <a href="https://instagram.com/lu.ca_999" target="_blank" className="group px-12 py-5 glass-card font-bold rounded-full transition-all flex items-center gap-2">
              <Instagram size={18} /> @lu.ca_999
            </a>
          </div>
        </div>
      </section>

      {/* Stats Counter Overlay */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40">
        <div className="glass-card px-6 py-3 rounded-full flex items-center gap-4 border-white/10 shadow-2xl">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full border-2 border-black bg-blue-500 flex items-center justify-center"><TrendingUp size={10} className="text-white" /></div>
            <div className="w-6 h-6 rounded-full border-2 border-black bg-purple-500 flex items-center justify-center"><Award size={10} className="text-white" /></div>
            <div className="w-6 h-6 rounded-full border-2 border-black bg-gray-800 flex items-center justify-center"><Globe size={10} className="text-white" /></div>
          </div>
          <div className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
            Total Impact: <span className="text-white"><Counter target={liveViews} duration={100} /> Views</span>
          </div>
        </div>
      </div>

      <footer className="py-20 text-center border-t border-white/5">
        <div className="text-sm font-bold tracking-[0.4em] uppercase opacity-20">
          Luca Razlaf © {new Date().getFullYear()} – Visionary Editing
        </div>
      </footer>
    </div>
  );
};

export default App;
