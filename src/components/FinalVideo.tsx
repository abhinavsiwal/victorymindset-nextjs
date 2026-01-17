"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function FinalVideo() {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const handlePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative w-full max-w-5xl mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brand-secondary/20 border-4 border-white bg-black aspect-video group"
            >
                <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    controls={isPlaying}
                    playsInline
                    onClick={handlePlay}
                >
                    <source src="/assets/victory-final-video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Custom Overlay (Visible when paused) */}
                {!isPlaying && (
                    <div 
                        className="absolute inset-0 bg-black/30 flex items-center justify-center cursor-pointer group-hover:bg-black/20 transition-all duration-300"
                        onClick={handlePlay}
                    >
                        {/* Play Button */}
                        <div className="relative">
                            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse" />
                            <div className="relative w-24 h-24 bg-white/10 backdrop-blur-md rounded-full border border-white/50 flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                                <Play size={40} className="text-white fill-white ml-2" />
                            </div>
                        </div>

                         <div className="absolute bottom-8 left-8 text-white text-left">
                            <p className="text-sm font-semibold uppercase tracking-widest opacity-80 mb-2">Watch Now</p>
                            <h3 className="text-2xl md:text-3xl font-bold">Discover Your Potential</h3>
                         </div>
                    </div>
                )}
            </motion.div>
             
             {/* Decorative Video Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-brand-primary/20 blur-[120px] -z-10 opacity-50 pointer-events-none" />
        </div>
    </section>
  );
}
