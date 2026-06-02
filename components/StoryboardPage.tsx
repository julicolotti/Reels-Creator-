
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { AnimatePresence, Reorder, motion } from 'framer-motion';
import { 
    Film, GripVertical, Play, Plus, Trash2, Type, Pause, X, Download, 
    Check, ArrowLeft, Music, Volume2, Move, Layout, Sparkles,
    Scissors, Wand2, Eye
} from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';
import { FeedPost, StoryboardClip } from '../types';

interface StoryboardPageProps {
  galleryPosts: FeedPost[];
  onBack: () => void;
}

const StoryboardPage: React.FC<StoryboardPageProps> = ({ galleryPosts, onBack }) => {
  const [clips, setClips] = useState<StoryboardClip[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentClipIndex, setCurrentClipIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Audio Track Selection
  const [selectedMusic, setSelectedMusic] = useState<string>('Trending Lo-Fi');
  
  // Text Editing
  const [editingClipId, setEditingClipId] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [textPosition, setTextPosition] = useState<'top' | 'center' | 'bottom'>('center');
  const [textStyle, setTextStyle] = useState<'classic' | 'modern' | 'bold'>('bold');

  // Export State
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportComplete, setExportComplete] = useState(false);
  const [exportSettings, setExportSettings] = useState({ resolution: '1080p', format: 'mp4' });

  // Filter available posts (only success ones)
  const availablePosts = galleryPosts.filter(p => p.status === 'success' && p.videoUrl);

  const handleAddClip = (post: FeedPost) => {
      const newClip: StoryboardClip = {
          id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          sourcePostId: post.id,
      };
      setClips([...clips, newClip]);
      
      // If this is the first clip, select it
      if (clips.length === 0) {
          setCurrentClipIndex(0);
      }
  };

  const handleRemoveClip = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      const newClips = clips.filter(c => c.id !== id);
      setClips(newClips);
      if (currentClipIndex >= newClips.length) {
          setCurrentClipIndex(Math.max(0, newClips.length - 1));
      }
  };

  const handleVideoEnded = () => {
      if (currentClipIndex < clips.length - 1) {
          setCurrentClipIndex(prev => prev + 1);
      } else {
          setIsPlaying(false);
          setCurrentClipIndex(0);
      }
  };

  useEffect(() => {
      if (videoRef.current) {
          if (isPlaying) {
              videoRef.current.play().catch(e => console.error("Play failed", e));
          } else {
              videoRef.current.pause();
          }
      }
  }, [currentClipIndex, isPlaying]);

  const currentClip = clips[currentClipIndex];
  const currentPost = currentClip ? availablePosts.find(p => p.id === currentClip.sourcePostId) : null;

  const toggleTextOverlay = (clip: StoryboardClip, e: React.MouseEvent) => {
     e.stopPropagation();
     if (editingClipId === clip.id) {
         setEditingClipId(null);
     } else {
         setEditingClipId(clip.id);
         setTextInput(clip.textOverlay?.content || '');
         setTextPosition(clip.textOverlay?.position || 'center');
         setTextStyle(clip.textOverlay?.style || 'bold');
     }
  };

  const saveTextOverlay = () => {
      if (editingClipId) {
          setClips(clips.map(c => {
              if (c.id === editingClipId) {
                  return {
                      ...c,
                      textOverlay: textInput ? { content: textInput, position: textPosition, style: textStyle } : undefined
                  };
              }
              return c;
          }));
          setEditingClipId(null);
      }
  };

  const startExport = () => {
    setIsExporting(true);
    setExportProgress(0);
    setShowExportMenu(false);

    // Simulate export process
    const interval = setInterval(() => {
        setExportProgress(prev => {
            if (prev >= 100) {
                clearInterval(interval);
                setIsExporting(false);
                setExportComplete(true);
                setTimeout(() => setExportComplete(false), 3000); 
                return 100;
            }
            return prev + (Math.random() * 8);
        });
    }, 150);
  };

  return (
    <div className="flex flex-col h-full bg-[#050505] text-white">
      
      {/* Export Progress Overlay */}
      <AnimatePresence>
        {isExporting && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-8"
            >
                <div className="w-full max-w-md space-y-8 text-center">
                    <div className="mb-4 inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 font-mono text-[10px] tracking-widest uppercase">
                        <Wand2 className="w-3 h-3 animate-spin" />
                        <span>Rendering Viral Engine</span>
                    </div>
                    <h2 className="text-4xl font-bogle text-white tracking-tight">Finalizing Your Reel</h2>
                    <div className="relative pt-4">
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                                className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-500" 
                                initial={{ width: 0 }}
                                animate={{ width: `${exportProgress}%` }}
                                transition={{ ease: "linear" }}
                            />
                        </div>
                        <div className="absolute top-0 right-0 text-white font-mono text-sm">{Math.round(exportProgress)}%</div>
                    </div>
                    <p className="text-white/40 text-sm">Optimizing frames for retention and engagement...</p>
                </div>
            </motion.div>
        )}
        
        {exportComplete && (
             <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[100] bg-green-500 text-black px-8 py-4 rounded-3xl font-bold shadow-2xl flex items-center gap-3 backdrop-blur-md"
            >
                <div className="w-8 h-8 bg-black/10 rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-black" />
                </div>
                Your Pro Reel is ready to share!
            </motion.div>
        )}
      </AnimatePresence>

      {/* Header / Toolbar */}
      <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#0a0a0a] shrink-0">
          <div className="flex items-center gap-5">
              <button 
                onClick={onBack}
                className="p-2.5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all border border-white/5 text-white/50 hover:text-white group active:scale-95"
                title="Exit Editor"
              >
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <div className="h-6 w-px bg-white/10 mx-1"></div>
              <div>
                  <h1 className="font-bogle text-lg tracking-tight uppercase">Motion Editor</h1>
                  <p className="text-[10px] text-white/30 tracking-[0.2em] font-bold">PRO STUDIO v3.1</p>
              </div>
          </div>
          
          <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5 mr-4">
                  <Film className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-mono text-white/60">
                      {clips.length} <span className="opacity-40">CLIPS</span> • {Math.round(clips.length * 4.5)}s <span className="opacity-40">EST.</span>
                  </span>
              </div>
              
              <div className="relative">
                  <button 
                    onClick={() => setShowExportMenu(!showExportMenu)}
                    disabled={clips.length === 0}
                    className={`group relative px-6 py-2.5 rounded-xl font-bold text-sm overflow-hidden transition-all active:scale-95 ${clips.length === 0 ? 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5' : 'bg-white text-black hover:bg-neutral-200'}`}
                  >
                      <span className="flex items-center gap-2 relative z-10">
                        <Download className="w-4 h-4" />
                        Export Reel
                      </span>
                  </button>
                  
                  <AnimatePresence>
                      {showExportMenu && (
                          <motion.div 
                              initial={{ opacity: 0, y: 12, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 12, scale: 0.95 }}
                              className="absolute top-full right-0 mt-3 w-72 bg-[#151515] border border-white/10 rounded-[2rem] shadow-2xl p-6 z-[80] ring-1 ring-white/10"
                          >
                               <div className="flex items-center justify-between mb-6">
                                   <h3 className="text-sm font-bold text-white uppercase tracking-widest\">Render Settings</h3>
                                   <button onClick={() => setShowExportMenu(false)} className="text-white/30 hover:text-white transition-colors">
                                       <X className="w-4 h-4" />
                                   </button>
                               </div>
                               
                               <div className="space-y-6 mb-8">
                                   <div>
                                       <label className="block text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3 ml-1\">Resolution</label>
                                       <div className="flex gap-1.5 p-1 bg-black/40 rounded-xl border border-white/5\">
                                           {['720p', '1080p', '4K'].map(res => (
                                               <button 
                                                key={res}
                                                onClick={() => setExportSettings(s => ({...s, resolution: res}))}
                                                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${exportSettings.resolution === res ? 'bg-white text-black' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
                                               >
                                                   {res}
                                               </button>
                                           ))}
                                       </div>
                                   </div>
                               </div>

                               <button 
                                onClick={startExport}
                                className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-purple-900/20 transition-all active:scale-95"
                               >
                                   <Sparkles className="w-4 h-4" />
                                   Render & Share
                               </button>
                          </motion.div>
                      )}
                  </AnimatePresence>
              </div>
          </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Assets & Controls */}
        <div className="w-[340px] bg-[#0a0a0a] border-r border-white/5 flex flex-col h-full overflow-hidden shrink-0">
            {/* Tabs */}
            <div className="flex p-2 gap-1 border-b border-white/5 shrink-0\">
                <button className="flex-1 py-2 bg-white/5 rounded-lg text-[10px] font-bold tracking-widest uppercase text-white flex items-center justify-center gap-2\">
                    <Film className="w-3.5 h-3.5" />
                    Library
                </button>
                <button className="flex-1 py-2 text-[10px] font-bold tracking-widest uppercase text-white/30 hover:text-white transition-colors flex items-center justify-center gap-2\">
                    <Music className="w-3.5 h-3.5" />
                    Audio
                </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar\">
                {/* Available Clips */}
                <div className="p-4\">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-1">Your Recordings</span>
                        <span className="text-[10px] px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20\">{availablePosts.length} available</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3\">
                        {availablePosts.length === 0 ? (
                            <div className="col-span-2 py-12 flex flex-col items-center justify-center border border-dashed border-white/5 rounded-2xl bg-white/5">
                                <Film className="w-8 h-8 opacity-10 mb-3" />
                                <p className="text-[10px] text-white/20 uppercase tracking-widest text-center px-4\">No videos in gallery.<br/>Create items in home feed first.</p>
                            </div>
                        ) : (
                            availablePosts.map(post => (
                                <motion.div 
                                    key={post.id} 
                                    whileHover={{ scale: 0.98 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="aspect-[9/16] bg-black rounded-2xl overflow-hidden border border-white/10 relative group cursor-pointer hover:border-purple-500/50 transition-all shadow-lg"
                                    onClick={() => handleAddClip(post)}
                                >
                                    <video src={post.videoUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" muted />
                                    <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none">
                                        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-purple-500 w-1/3"></div>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                        <div className="bg-white text-black p-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl\">
                                            <Plus className="w-5 h-5" />
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>

                {/* Simulated Audio Selection */}
                <div className="p-4 border-t border-white/5\">
                    <div className="flex items-center gap-2 mb-4">
                        <Volume2 className="w-4 h-4 text-white/30" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/30\">Trending Music</span>
                    </div>
                    <div className="space-y-2\">
                        {['Trending Lo-Fi', 'Cyber Vibes', 'Retention Beats', 'Narrative Ambient'].map(track => (
                            <button 
                                key={track}
                                onClick={() => setSelectedMusic(track)}
                                className={`w-full p-3 rounded-xl flex items-center justify-between transition-all border ${selectedMusic === track ? 'bg-purple-600/10 border-purple-500/40 text-white' : 'bg-white/5 border-transparent text-white/40 hover:bg-white/10'}`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-1 h-1 rounded-full ${selectedMusic === track ? 'bg-purple-400 animate-pulse' : 'bg-transparent'}`} />
                                    <span className="text-xs font-medium tracking-tight">{track}</span>
                                </div>
                                <Music className={`w-3.5 h-3.5 ${selectedMusic === track ? 'text-purple-400' : 'opacity-20'}`} />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Center: Main Preview Area */}
        <div className="flex-1 flex flex-col relative bg-[#050505] overflow-hidden\">
            {/* View Controls */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 flex gap-1 p-1 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl\">
                <button className="px-4 py-1.5 bg-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white flex items-center gap-2\">
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                </button>
                <button className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white transition-colors flex items-center gap-2\">
                    <Layout className="w-3.5 h-3.5" />
                    Mask-Safe
                </button>
            </div>

            <div className="flex-1 flex items-center justify-center p-8 bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.05),_transparent_70%)]\">
                {currentPost ? (
                    <div className="relative aspect-[9/16] h-full max-h-[640px] bg-black rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border border-white/10 group\">
                         <video 
                            ref={videoRef}
                            src={currentPost.videoUrl} 
                            className="w-full h-full object-cover" 
                            onEnded={handleVideoEnded}
                            playsInline
                            key={`${currentClipIndex}-${currentPost.id}`} // Force reload on index change
                         />
                         
                         {/* Overlay Rendering with dynamic styles */}
                         {currentClip?.textOverlay && (
                             <div className={`absolute inset-0 flex items-center px-8 pointer-events-none transition-all duration-500
                                ${currentClip.textOverlay.position === 'top' ? 'justify-start pt-16 flex-col' : ''}
                                ${currentClip.textOverlay.position === 'center' ? 'justify-center items-center' : ''}
                                ${currentClip.textOverlay.position === 'bottom' ? 'justify-end pb-24 flex-col' : ''}
                             `}>
                                 <motion.h2 
                                    initial={{ scale: 0.9, opacity: 0, y: 10 }}
                                    animate={{ scale: 1, opacity: 1, y: 0 }}
                                    className={`text-center leading-tight tracking-tight px-4
                                        ${currentClip.textOverlay.style === 'bold' ? 'text-5xl font-bogle text-white drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)] uppercase italic' : ''}
                                        ${currentClip.textOverlay.style === 'modern' ? 'text-4xl font-sans font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50' : ''}
                                        ${currentClip.textOverlay.style === 'classic' ? 'text-3xl font-serif text-white bg-black/60 px-4 py-2 rounded-lg' : ''}
                                    `}
                                 >
                                     {currentClip.textOverlay.content}
                                 </motion.h2>
                             </div>
                         )}

                         {/* Playback Controls Float */}
                         <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-black/60 backdrop-blur-2xl px-8 py-4 rounded-[2rem] border border-white/10 shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0\">
                              <button 
                                  onClick={() => setIsPlaying(!isPlaying)}
                                  className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-xl shadow-white/5\"
                              >
                                  {isPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
                              </button>
                              <div className="flex flex-col\">
                                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-0.5\">Clip {currentClipIndex + 1} / {clips.length}</span>
                                  <span className="text-xs font-mono text-white tracking-widest uppercase\">0:04 <span className="text-white/20\">/ 0:15</span></span>
                              </div>
                         </div>
                    </div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center group\"
                    >
                        <div className="w-32 h-32 bg-white/5 rounded-[2.5rem] border border-white/5 flex items-center justify-center mb-8 mx-auto group-hover:border-purple-500/30 transition-colors shadow-2xl\">
                            <Scissors className="w-12 h-12 text-white/10 group-hover:text-purple-500/50 transition-colors" />
                        </div>
                        <h2 className="text-2xl font-bogle text-white mb-3">Storyboard Empty</h2>
                        <p className="text-white/30 text-sm max-w-[280px] mx-auto leading-relaxed\">Drag your generated AI clips from the library to build your viral reel sequencing.</p>
                    </motion.div>
                )}
            </div>

            {/* Timeline Wrapper */}
            <div className="h-72 bg-[#0a0a0a] border-t border-white/5 flex flex-col shrink-0\">
                <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center\">
                    <div className="flex gap-4\">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30\">Global Timeline</span>
                        <div className="flex items-center gap-1.5\">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/50 animate-pulse"></div>
                            <span className="text-[10px] text-white/50 font-mono\">MASTER OUT: 1080P @ 30FPS</span>
                        </div>
                    </div>
                    {clips.length > 0 && (
                        <button onClick={() => setClips([])} className="text-[10px] font-bold text-red-500/50 hover:text-red-500 transition-colors uppercase tracking-widest flex items-center gap-2\">
                            <Trash2 className="w-3 h-3" />
                            Clear Timeline
                        </button>
                    )}
                </div>
                
                <div className="flex-1 overflow-x-auto no-scrollbar scroll-smooth flex gap-4 items-center px-12\">
                    <Reorder.Group axis="x" values={clips} onReorder={setClips} className="flex gap-5 h-full items-center min-w-full\">
                        {clips.map((clip, index) => {
                            const post = availablePosts.find(p => p.id === clip.sourcePostId);
                            if (!post) return null;

                            const isActive = index === currentClipIndex;
                            const isEditing = editingClipId === clip.id;

                            return (
                                <Reorder.Item 
                                    key={clip.id} 
                                    value={clip}
                                    onClick={() => setCurrentClipIndex(index)}
                                    dragListener={!isEditing}
                                >
                                    <div className={`w-[140px] aspect-[9/16] h-[200px] bg-[#111] rounded-[1.5rem] border transition-all cursor-pointer relative group flex flex-col overflow-hidden shrink-0 shadow-2xl transition-all duration-300
                                        ${isActive ? 'border-purple-500 ring-4 ring-purple-500/20 scale-[1.03] z-10' : 'border-white/5 hover:border-white/20'}`}
                                    >
                                        <div className="flex-1 relative overflow-hidden\">
                                            <img src={post.referenceImageBase64 ? `data:image/png;base64,${post.referenceImageBase64}` : post.avatarUrl} className={`w-full h-full object-cover transition-all duration-700 ${isActive ? 'scale-110 opacity-100' : 'opacity-40 grayscale group-hover:grayscale-0'}`} />
                                            
                                            {/* Clip Actions */}
                                            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity\">
                                                <button 
                                                    onClick={(e) => handleRemoveClip(clip.id, e)}
                                                    className="p-2 bg-black/80 backdrop-blur-md rounded-xl border border-white/10 hover:bg-red-500 hover:border-red-400 text-white transition-all shadow-xl\"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                                <button 
                                                    onClick={(e) => toggleTextOverlay(clip, e)}
                                                    className={`p-2 rounded-xl border transition-all shadow-xl backdrop-blur-md ${clip.textOverlay ? 'bg-purple-600 border-purple-400 text-white' : 'bg-black/80 border-white/10 text-white/50 hover:bg-white/10 hover:text-white'}`}
                                                >
                                                    <Type className="w-4 h-4" />
                                                </button>
                                            </div>

                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity\">
                                                <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 animate-pulse\">
                                                    <GripVertical className="w-6 h-6 text-white/50" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-3 bg-black/20 flex items-center justify-between shrink-0\">
                                            <span className="text-[10px] font-mono text-white/30 tracking-widest font-bold px-2 py-0.5 bg-white/5 rounded-md\">{String(index + 1).padStart(2, '0')}</span>
                                            {clip.textOverlay && (
                                                <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]\"></div>
                                            )}
                                        </div>

                                        {/* Text Edit Sheet */}
                                        <AnimatePresence>
                                            {isEditing && (
                                                <motion.div 
                                                    initial={{ y: '100%', opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    exit={{ y: '100%', opacity: 0 }}
                                                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                                                    className="absolute inset-x-0 bottom-0 top-0 bg-neutral-900 z-[30] flex flex-col p-4 shadow-2xl overflow-hidden\"
                                                >
                                                    <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                                                        <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest\">Add Hooks</span>
                                                        <button onClick={() => setEditingClipId(null)} className="text-white/30 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
                                                    </div>
                                                    
                                                    <div className="flex-1 space-y-4 no-scrollbar overflow-y-auto\">
                                                        <textarea 
                                                            autoFocus
                                                            value={textInput}
                                                            onChange={(e) => setTextInput(e.target.value)}
                                                            className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-purple-500 min-h-[60px] resize-none\"
                                                            placeholder="Overlay Viral Text..."
                                                        />
                                                        
                                                        <div className="space-y-3\">
                                                            <div className="flex gap-1 bg-black/40 p-1 rounded-xl border border-white/5\">
                                                                {(['top', 'center', 'bottom'] as const).map(pos => (
                                                                    <button 
                                                                        key={pos}
                                                                        onClick={() => setTextPosition(pos)}
                                                                        className={`flex-1 flex flex-col items-center gap-1.5 py-2 rounded-lg transition-all ${textPosition === pos ? 'bg-white text-black' : 'text-white/30 hover:text-white'}`}
                                                                    >
                                                                        <Move className="w-3.5 h-3.5" />
                                                                        <span className="text-[8px] uppercase font-bold tracking-widest\">{pos}</span>
                                                                    </button>
                                                                ))}
                                                            </div>
                                                            <div className="flex gap-1 bg-black/40 p-1 rounded-xl border border-white/5\">
                                                                {(['classic', 'modern', 'bold'] as const).map(style => (
                                                                    <button 
                                                                        key={style}
                                                                        onClick={() => setTextStyle(style)}
                                                                        className={`flex-1 py-2 rounded-lg text-[8px] font-bold uppercase tracking-widest transition-all ${textStyle === style ? 'bg-indigo-600 text-white shadow-lg' : 'text-white/30 hover:text-white'}`}
                                                                    >
                                                                        {style}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <button 
                                                        onClick={saveTextOverlay} 
                                                        className="w-full mt-4 py-3 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-neutral-200 transition-all active:scale-95 shadow-2xl\"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                        Apply Hook
                                                    </button>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </Reorder.Item>
                            );
                        })}
                        
                        {clips.length === 0 && (
                            <div className="w-[140px] aspect-[9/16] h-[200px] flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-[1.5rem] bg-white/[0.02] text-white/10 group\">
                                <Plus className="w-8 h-8 mb-4 opacity-5 group-hover:opacity-20 transition-opacity" />
                                <span className="text-[10px] font-bold uppercase tracking-widest\">Sequencer</span>
                                <span className="text-[8px] opacity-20\">0.00s</span>
                            </div>
                        )}
                    </Reorder.Group>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default StoryboardPage;

