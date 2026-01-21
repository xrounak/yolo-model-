import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward } from 'lucide-react';

const VideoCanvasPlayer = ({
    mode,
    videoSrc,
    cameraStream,
    detections,
    onVideoLoaded,
    isProcessing
}) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const containerRef = useRef(null);

    // Video control states
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(true);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [showControls, setShowControls] = useState(false);

    // Toggle play/pause
    const togglePlayPause = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;

        if (video.paused) {
            video.play();
            setIsPlaying(true);
        } else {
            video.pause();
            setIsPlaying(false);
        }
    }, []);

    // Toggle mute/unmute
    const toggleMute = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;

        video.muted = !video.muted;
        setIsMuted(video.muted);
    }, []);

    // Skip forward/backward
    const skip = useCallback((seconds) => {
        const video = videoRef.current;
        if (!video) return;

        video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + seconds));
    }, []);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Only handle if not typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

            switch (e.key) {
                case ' ':
                    e.preventDefault();
                    togglePlayPause();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    skip(-3);
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    skip(3);
                    break;
                case 'm':
                case 'M':
                    toggleMute();
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [togglePlayPause, toggleMute, skip]);

    // Update time display
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleTimeUpdate = () => setCurrentTime(video.currentTime);
        const handleLoadedMetadata = () => setDuration(video.duration);
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        video.addEventListener('timeupdate', handleTimeUpdate);
        video.addEventListener('loadedmetadata', handleLoadedMetadata);
        video.addEventListener('play', handlePlay);
        video.addEventListener('pause', handlePause);

        return () => {
            video.removeEventListener('timeupdate', handleTimeUpdate);
            video.removeEventListener('loadedmetadata', handleLoadedMetadata);
            video.removeEventListener('play', handlePlay);
            video.removeEventListener('pause', handlePause);
        };
    }, [videoSrc]);

    // Handle Camera Stream
    useEffect(() => {
        if (mode === 'camera' && videoRef.current && cameraStream) {
            videoRef.current.srcObject = cameraStream;
        } else if (mode === 'video' && videoRef.current) {
            videoRef.current.srcObject = null;
        }
    }, [mode, cameraStream]);

    // Handle Canvas Drawing
    useEffect(() => {
        const canvas = canvasRef.current;
        const video = videoRef.current;

        if (!canvas || !video) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const render = () => {
            if (video.readyState === video.HAVE_ENOUGH_DATA) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;

                ctx.clearRect(0, 0, canvas.width, canvas.height);

                detections.forEach((d) => {
                    const { x, y, width, height } = d.box;

                    let color = '#3b82f6';
                    if (d.type === 'Car') color = '#22c55e';
                    if (d.type === 'Bike') color = '#eab308';
                    if (d.type === 'Truck') color = '#ef4444';

                    ctx.strokeStyle = color;
                    ctx.lineWidth = 3;
                    ctx.strokeRect(x, y, width, height);

                    ctx.fillStyle = color;
                    ctx.globalAlpha = 0.7;
                    ctx.fillRect(x, y - 24, width, 24);
                    ctx.globalAlpha = 1.0;

                    ctx.fillStyle = '#fff';
                    ctx.font = 'bold 14px sans-serif';
                    ctx.fillText(`${d.type} • ${d.speed} km/h`, x + 5, y - 7);
                });
            }
            animationFrameId = requestAnimationFrame(render);
        };

        render();
        return () => cancelAnimationFrame(animationFrameId);
    }, [detections]);

    // Format time helper
    const formatTime = (time) => {
        if (isNaN(time)) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    // Progress bar click handler
    const handleProgressClick = (e) => {
        const video = videoRef.current;
        if (!video || !duration) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        video.currentTime = percent * duration;
    };

    // Check if we have a valid source
    const hasVideoSource = mode === 'video' && videoSrc;
    const hasCameraStream = mode === 'camera' && cameraStream;
    const hasSource = hasVideoSource || hasCameraStream;

    return (
        <div
            ref={containerRef}
            className="relative w-full h-full bg-black rounded-xl overflow-hidden shadow-2xl border border-gray-800 group"
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => setShowControls(false)}
        >
            {/* Empty State - No Video Uploaded */}
            {!hasSource && !isProcessing && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black">
                    <div className="text-center p-8">
                        {/* Icon */}
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-800/50 flex items-center justify-center border border-gray-700">
                            <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                        </div>

                        {/* Text */}
                        <h3 className="text-lg font-semibold text-gray-300 mb-2">
                            {mode === 'video' ? 'No Video Uploaded' : 'Camera Not Active'}
                        </h3>
                        <p className="text-sm text-gray-500 max-w-xs mx-auto mb-4">
                            {mode === 'video'
                                ? 'Upload an MP4 video file to start vehicle detection analysis'
                                : 'Click "Start Camera Feed" to enable live detection'
                            }
                        </p>

                        {/* Hints */}
                        <div className="flex items-center justify-center gap-4 text-xs text-gray-600">
                            <span className="flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                                YOLOv8 Ready
                            </span>
                            <span className="flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                                Real-time Analysis
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* Loading Overlay */}
            {isProcessing && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-blue-400 font-medium animate-pulse">Processing AI Model...</p>
                </div>
            )}

            {/* Video Element */}
            <video
                ref={videoRef}
                src={mode === 'video' ? videoSrc : undefined}
                autoPlay
                loop={mode === 'video'}
                muted={isMuted}
                playsInline
                onLoadedMetadata={(e) => onVideoLoaded && onVideoLoaded(e.target)}
                className={`absolute inset-0 w-full h-full object-contain cursor-pointer ${!hasSource ? 'hidden' : ''}`}
                onClick={togglePlayPause}
            />

            {/* Canvas Overlay */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
            />

            {/* Top Info Bar */}
            <div className="absolute top-4 left-4 z-10 flex gap-2">
                <div className="bg-black/60 backdrop-blur px-3 py-1 rounded-full text-xs font-mono text-green-400 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    {mode === 'camera' ? 'LIVE FEED' : 'VIDEO PLAYBACK'}
                </div>
                <div className="bg-black/60 backdrop-blur px-3 py-1 rounded-full text-xs font-mono text-blue-400">
                    YOLOv8-Nano
                </div>
            </div>

            {/* Video Controls Bar - Only show for video mode */}
            {mode === 'video' && (
                <div className={`absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/90 to-transparent p-4 transition-opacity duration-300 ${showControls || !isPlaying ? 'opacity-100' : 'opacity-0'}`}>

                    {/* Progress Bar */}
                    <div
                        className="w-full h-1 bg-gray-700 rounded-full mb-3 cursor-pointer group/progress"
                        onClick={handleProgressClick}
                    >
                        <div
                            className="h-full bg-blue-500 rounded-full relative transition-all"
                            style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
                        >
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-400 rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity"></div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {/* Skip Back */}
                            <button
                                onClick={() => skip(-3)}
                                className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-300 hover:text-white"
                                title="Skip back 3s (←)"
                            >
                                <SkipBack size={18} />
                            </button>

                            {/* Play/Pause */}
                            <button
                                onClick={togglePlayPause}
                                className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
                                title="Play/Pause (Space)"
                            >
                                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                            </button>

                            {/* Skip Forward */}
                            <button
                                onClick={() => skip(3)}
                                className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-300 hover:text-white"
                                title="Skip forward 3s (→)"
                            >
                                <SkipForward size={18} />
                            </button>

                            {/* Time Display */}
                            <span className="text-xs text-gray-400 font-mono ml-2">
                                {formatTime(currentTime)} / {formatTime(duration)}
                            </span>
                        </div>

                        {/* Right Controls */}
                        <div className="flex items-center gap-2">
                            {/* Mute/Unmute */}
                            <button
                                onClick={toggleMute}
                                className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-300 hover:text-white"
                                title="Mute/Unmute (M)"
                            >
                                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Keyboard Shortcuts Hint */}
                    <div className="text-[10px] text-gray-500 mt-2 text-center">
                        Space: Play/Pause | ←/→: Skip 3s | M: Mute
                    </div>
                </div>
            )}

            {/* Center Play Button (when paused) */}
            {mode === 'video' && !isPlaying && !isProcessing && (
                <div
                    className="absolute inset-0 flex items-center justify-center cursor-pointer z-10"
                    onClick={togglePlayPause}
                >
                    <div className="p-6 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70 transition-colors">
                        <Play size={48} className="text-white ml-1" />
                    </div>
                </div>
            )}
        </div>
    );
};

export default VideoCanvasPlayer;
