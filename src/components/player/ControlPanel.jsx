import React from 'react';
import { Camera, Video, Upload, Play, Pause, AlertCircle } from 'lucide-react';

const ControlPanel = ({
    mode,
    setMode,
    onFileUpload,
    isProcessing,
    isActive,
    toggleActive
}) => {
    return (
        <div className="bg-dark-800/50 p-6 rounded-xl border border-gray-800 space-y-6">

            {/* Mode Toggle */}
            <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Input Source</h3>
                <div className="flex bg-gray-900 rounded-lg p-1 border border-gray-800">
                    <button
                        onClick={() => setMode('video')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-all ${mode === 'video'
                                ? 'bg-blue-600 text-white shadow-lg'
                                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                            }`}
                    >
                        <Video size={16} />
                        Video Upload
                    </button>
                    <button
                        onClick={() => setMode('camera')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-all ${mode === 'camera'
                                ? 'bg-green-600 text-white shadow-lg'
                                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                            }`}
                    >
                        <Camera size={16} />
                        Live Camera
                    </button>
                </div>
            </div>

            {/* Dynamic Controls based on Mode */}
            <div className="min-h-[120px]">
                {mode === 'video' ? (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="border-2 border-dashed border-gray-700 rounded-xl p-6 text-center hover:border-blue-500/50 hover:bg-blue-500/5 transition-colors group cursor-pointer relative">
                            <input
                                type="file"
                                accept="video/mp4"
                                onChange={onFileUpload}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <Upload className="mx-auto mb-2 text-gray-500 group-hover:text-blue-400 transition-colors" size={24} />
                            <p className="text-sm text-gray-300 font-medium">Click to upload MP4</p>
                            <p className="text-xs text-gray-500 mt-1">Max size 50MB</p>
                        </div>

                        {/* Play/Pause (Mock) */}
                        <button
                            onClick={toggleActive}
                            className="w-full py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg flex items-center justify-center gap-2 font-medium transition-colors border border-gray-700"
                        >
                            {isActive ? <Pause size={18} /> : <Play size={18} />}
                            {isActive ? 'Pause Processing' : 'Resume Processing'}
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="bg-green-900/10 border border-green-900/30 rounded-lg p-4 flex items-start gap-3">
                            <AlertCircle size={20} className="text-green-500 mt-0.5" />
                            <div>
                                <h4 className="text-green-400 text-sm font-medium mb-1">Camera Active</h4>
                                <p className="text-xs text-green-500/80">
                                    Using default video input. Ensure adequate lighting for best detection results.
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={toggleActive}
                            className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 font-medium transition-all shadow-lg ${isActive
                                    ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20'
                                    : 'bg-green-600 text-white hover:bg-green-500'
                                }`}
                        >
                            {isActive ? (
                                <>Stop Camera Feed</>
                            ) : (
                                <>Start Camera Feed</>
                            )}
                        </button>
                    </div>
                )}
            </div>

            {/* Model Info */}
            <div className="pt-4 border-t border-gray-800">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Model confidence</span>
                    <span className="text-white font-mono">0.85</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[85%]"></div>
                </div>
            </div>

        </div>
    );
};

export default ControlPanel;
