
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { AnimatePresence } from 'framer-motion';
import { Camera, Edit3, Grid, Settings, Upload, Video as VideoIcon, Crown, Star } from 'lucide-react';
import React, { useRef } from 'react';
import { FeedPost, UserPlan, UserSettings } from '../types';
import VideoCard from './VideoCard';

interface ProfilePageProps {
  userSettings: UserSettings | null;
  posts: FeedPost[];
  onUpload: (file: File) => void;
  onEditProfile: () => void;
  onUpgrade?: () => void;
  onLike?: (id: string) => void;
  onComment?: (id: string, text: string) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ userSettings, posts, onUpload, onEditProfile, onUpgrade, onLike, onComment }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = React.useState<'posts' | 'reels'>('posts');
  
  // Filter for user generated content
  const userPosts = posts.filter(post => post.isUserGenerated);
  const totalLikes = userPosts.reduce((acc, curr) => acc + (curr.likes || 0), 0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          onUpload(file);
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto p-6 pb-32">
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12 border-b border-white/10 pb-12">
            <div className="relative group">
                <div className="w-32 h-32 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-purple-500 via-indigo-500 to-indigo-600 p-1 shadow-2xl shadow-indigo-500/20">
                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-black bg-neutral-900">
                        {userSettings?.avatarBase64 ? (
                            <img 
                                src={userSettings.avatarBase64} 
                                alt="Profile" 
                                className="w-full h-full object-cover" 
                            />
                        ) : (
                             <div className="w-full h-full flex items-center justify-center">
                                 <Camera className="w-12 h-12 text-white/10" />
                             </div>
                        )}
                    </div>
                </div>
                <button 
                    onClick={onEditProfile} 
                    className="absolute bottom-1 right-1 p-3 bg-white text-black rounded-full border-4 border-black hover:scale-110 transition-transform shadow-xl active:scale-95"
                    title="Edit Profile Image"
                >
                    <Edit3 className="w-4 h-4" />
                </button>
            </div>

            <div className="flex-1 text-center md:text-left mt-4 md:mt-0">
                <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
                    <h1 className="text-4xl font-bogle text-white tracking-tight flex items-center gap-3">
                        {userSettings?.displayName || "Anonymous Creator"}
                        {userSettings?.plan === UserPlan.PRO && (
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" title="Pro Creator">
                                <Crown className="w-4 h-4 text-white" />
                            </div>
                        )}
                    </h1>
                    <div className="flex items-center gap-2">
                        {userSettings?.niche && (
                            <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                                {userSettings.niche} Expert
                            </span>
                        )}
                        {userSettings?.plan !== UserPlan.PRO && (
                            <button 
                                onClick={onUpgrade}
                                className="px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-yellow-500 hover:bg-yellow-500/20 transition-colors flex items-center gap-1.5"
                            >
                                <Star className="w-3 h-3 fill-current" /> GO PRO
                            </button>
                        )}
                    </div>
                </div>
                
                {userSettings?.bio && (
                    <p className="text-white/70 text-sm max-w-xl mb-6 leading-relaxed italic">
                        "{userSettings.bio}"
                    </p>
                )}

                <div className="flex items-center justify-center md:justify-start gap-12 mb-8">
                    <div className="text-center md:text-left">
                        <div className="text-2xl font-bogle text-white">{userPosts.length}</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">Creations</div>
                    </div>
                     <div className="text-center md:text-left">
                        <div className="text-2xl font-bogle text-white flex items-center justify-center md:justify-start gap-2">
                            {totalLikes}
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                        </div>
                        <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">Total Likes</div>
                    </div>
                    <div className="text-center md:text-left">
                        <div className="text-2xl font-bogle text-white">0</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">Followers</div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                     <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-3 shadow-lg shadow-white/5 active:scale-95"
                     >
                         <Upload className="w-4 h-4" />
                         Upload Video
                     </button>
                     <input type="file" ref={fileInputRef} className="hidden" accept="video/mp4,video/quicktime" onChange={handleFileChange} />
                     
                     <button 
                        onClick={onEditProfile} 
                        className="px-8 py-3 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-3 active:scale-95"
                     >
                         <Settings className="w-4 h-4" />
                         Edit Brand Profile
                     </button>
                </div>
            </div>
        </div>

        {/* Content Tabs */}
        <div className="flex items-center justify-center gap-16 border-b border-white/5 mb-10">
            <button 
                onClick={() => setActiveTab('posts')}
                className={`flex items-center gap-2 pb-5 border-b-2 transition-all font-bold tracking-widest text-xs ${activeTab === 'posts' ? 'border-white text-white' : 'border-transparent text-white/30 hover:text-white/60'}`}
            >
                <Grid className="w-4 h-4" />
                POSTS
            </button>
            <button 
                onClick={() => setActiveTab('reels')}
                className={`flex items-center gap-2 pb-5 border-b-2 transition-all font-bold tracking-widest text-xs ${activeTab === 'reels' ? 'border-white text-white' : 'border-transparent text-white/30 hover:text-white/60'}`}
            >
                <VideoIcon className="w-4 h-4" />
                COLLECTIONS
            </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence initial={false}>
            {userPosts.map((post) => (
              <VideoCard 
                key={post.id} 
                post={post} 
                onLike={onLike}
                onComment={onComment}
              />
            ))}
          </AnimatePresence>
          
          {userPosts.length === 0 && (
              <div className="col-span-full py-24 flex flex-col items-center justify-center text-white/20 border-2 border-dashed border-white/5 rounded-[3rem] bg-white/5">
                  <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-6 ring-1 ring-white/10">
                    <Camera className="w-8 h-8 opacity-20" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">No Posts Yet</h3>
                  <p className="text-sm max-w-xs text-center opacity-40">Start creating viral content or upload your own videos to see them here.</p>
              </div>
          )}
        </div>
    </div>
  );
};

export default ProfilePage;
