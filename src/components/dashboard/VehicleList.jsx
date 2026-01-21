import React from 'react';
import { Clock } from 'lucide-react';

const VehicleList = ({ detections }) => {
    return (
        <div className="bg-dark-800/50 rounded-xl border border-gray-800 flex flex-col h-80">
            <div className="p-4 border-b border-gray-800 flex justify-between items-center">
                <h3 className="text-sm font-semibold text-gray-300">Live Detections</h3>
                <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded-full animate-pulse">
                    {detections.length} Active
                </span>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
                {detections.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-40 text-gray-600">
                        <Clock size={24} className="mb-2 opacity-50" />
                        <span className="text-xs">Waiting for vehicles...</span>
                    </div>
                ) : (
                    detections.map((d) => (
                        <div
                            key={d.id}
                            className="bg-gray-800/40 p-3 rounded-lg border border-gray-700/50 hover:border-gray-600 transition-colors flex justify-between items-center group cursor-pointer"
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-1.5 h-1.5 rounded-full ${d.type === 'Car' ? 'bg-green-500' :
                                    d.type === 'Bike' ? 'bg-yellow-500' : 'bg-red-500'
                                    }`}></div>
                                <div>
                                    <div className="text-sm font-medium text-gray-200">{d.plate}</div>
                                    <div className="text-xs text-gray-500">{d.brand} {d.type}</div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-mono text-blue-400 font-bold">{d.speed} <span className="text-[10px] text-gray-600 font-normal">KM/H</span></div>
                                <div className="text-[10px] text-gray-500">{(d.confidence * 100).toFixed(0)}% Conf</div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default VehicleList;
