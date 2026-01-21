import React from 'react';
import { Car, Truck, Activity } from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
    <div className="bg-dark-800/50 p-4 rounded-xl border border-gray-800 hover:border-gray-700 transition-colors">
        <div className="flex justify-between items-start mb-2">
            <div className="p-2 rounded-lg bg-gray-800/50 text-gray-400">
                <Icon size={20} color={color} />
            </div>
            {subtext && <span className="text-xs text-gray-500 font-mono">{subtext}</span>}
        </div>
        <div className="text-2xl font-bold text-white mb-1">{value}</div>
        <div className="text-xs text-gray-400 font-medium">{title}</div>
    </div>
);

const StatsCards = ({ stats }) => {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
                title="Total Vehicles"
                value={stats.totalDetected}
                icon={Car}
                color="#3b82f6"
                subtext="Session"
            />
            <StatCard
                title="Avg Speed"
                value={`${stats.averageSpeed} km/h`}
                icon={Activity}
                color="#22c55e"
                subtext="Real-time"
            />
            <StatCard
                title="Max Speed"
                value={`${stats.maxSpeed} km/h`}
                icon={Activity}
                color="#ef4444"
                subtext="Peak"
            />
            <StatCard
                title="Active Objects"
                value={Object.values(stats.vehicleCounts).reduce((a, b) => a + b, 0)}
                icon={Truck}
                color="#eab308"
                subtext="Cumulative"
            />
        </div>
    );
};

export default StatsCards;
