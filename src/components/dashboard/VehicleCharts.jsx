import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const VehicleCharts = ({ counts }) => {
    const data = {
        labels: ['Car', 'Bike', 'Truck', 'Bus'],
        datasets: [
            {
                data: [counts.Car, counts.Bike, counts.Truck, counts.Bus],
                backgroundColor: [
                    '#22c55e', // green-500
                    '#eab308', // yellow-500
                    '#ef4444', // red-500
                    '#3b82f6', // blue-500
                ],
                borderColor: '#1f2937', // gray-800
                borderWidth: 2,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    color: '#9ca3af',
                    font: {
                        family: "'monospace'",
                        size: 11
                    },
                    usePointStyle: true,
                }
            }
        },
        cutout: '70%',
    };

    return (
        <div className="bg-dark-800/50 p-4 rounded-xl border border-gray-800 h-64 flex flex-col">
            <h3 className="text-sm font-semibold text-gray-300 mb-4 px-2">Vehicle Distribution</h3>
            <div className="flex-1 relative">
                <Doughnut data={data} options={options} />
                {/* Center Text */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-white">
                            {Object.values(counts).reduce((a, b) => a + b, 0)}
                        </div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider">Total</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VehicleCharts;
