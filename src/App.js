import React, { useState } from 'react';
import VideoCanvasPlayer from './components/player/VideoCanvasPlayer';
import ControlPanel from './components/player/ControlPanel';
import StatsCards from './components/dashboard/StatsCards';
import VehicleCharts from './components/dashboard/VehicleCharts';
import VehicleList from './components/dashboard/VehicleList';
import { useVehicleDetection } from './hooks/useVehicleDetection';
import { useCameraStream } from './hooks/useCameraStream';
import { BrainCircuit } from 'lucide-react';

function App() {
  const [mode, setMode] = useState('video'); // 'video' | 'camera'
  const [videoSrc, setVideoSrc] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Dimensions for detection scaling
  const [vidDims, setVidDims] = useState({ width: 0, height: 0 });

  // Hooks
  const { stream, error: cameraError } = useCameraStream(mode === 'camera' && isActive);
  const { detections, stats } = useVehicleDetection(
    isActive && !isProcessing,
    vidDims.width,
    vidDims.height
  );

  // Handlers
  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsProcessing(true); // Fake processing state
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
      setIsActive(false);

      // Simulate AI loading
      setTimeout(() => {
        setIsProcessing(false);
        setIsActive(true);
      }, 2000);
    }
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setIsActive(false); // Stop current activity
    if (newMode === 'camera') {
      setTimeout(() => setIsActive(true), 500); // Auto-start camera after brief delay
    }
  };

  const onVideoLoaded = (videoEl) => {
    setVidDims({ width: videoEl.videoWidth, height: videoEl.videoHeight });
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-200 p-4 font-sans selection:bg-blue-500/30">

      {/* Header */}
      <header className="mb-4 flex items-center justify-between max-w-[1600px] mx-auto">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20">
            <BrainCircuit className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Sentin<span className="text-blue-500">AI</span> Vision</h1>
            <p className="text-xs text-gray-500 font-medium">Vehicle Detection & Analytics Dashboard</p>
          </div>
        </div>
        <div className="hidden md:block">
          <span className="px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-mono">
            System Online
          </span>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 max-w-[1600px] mx-auto">

        {/* LEFT COLUMN (Player & Stats) - Spans 8 cols */}
        <div className="lg:col-span-8 flex flex-col gap-4">

          {/* Video Player Section */}
          <div className="relative aspect-video">
            <VideoCanvasPlayer
              mode={mode}
              videoSrc={videoSrc}
              cameraStream={stream}
              detections={detections}
              onVideoLoaded={onVideoLoaded}
              isProcessing={isProcessing}
            />
            {cameraError && (
              <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/90">
                <p className="text-red-500">{cameraError}</p>
              </div>
            )}
          </div>

          {/* Quick Stats Row */}
          <StatsCards stats={stats} />
        </div>

        {/* RIGHT COLUMN (Controls & Lists) - Spans 4 cols */}
        <div className="lg:col-span-4 flex flex-col gap-4">

          {/* Controls */}
          <ControlPanel
            mode={mode}
            setMode={handleModeChange}
            onFileUpload={handleVideoUpload}
            isActive={isActive}
            toggleActive={() => setIsActive(!isActive)}
            isProcessing={isProcessing}
          />

          {/* Charts */}
          <VehicleCharts counts={stats.vehicleCounts} />

          {/* List */}
          <VehicleList detections={detections} />

        </div>

      </div>
    </div>
  );
}

export default App;
