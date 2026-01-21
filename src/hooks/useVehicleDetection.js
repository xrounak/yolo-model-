import { useState, useEffect, useRef } from 'react';
import { generateRandomDetection } from '../utils/detectionUtils';

export const useVehicleDetection = (isActive, videoWidth, videoHeight) => {
    const [detections, setDetections] = useState([]);
    const [stats, setStats] = useState({
        totalDetected: 0,
        averageSpeed: 0,
        maxSpeed: 0,
        vehicleCounts: { Car: 0, Bike: 0, Truck: 0, Bus: 0 }
    });

    const intervalRef = useRef(null);

    useEffect(() => {
        if (!isActive || !videoWidth || !videoHeight) {
            setDetections([]);
            if (intervalRef.current) clearInterval(intervalRef.current);
            return;
        }

        intervalRef.current = setInterval(() => {
            // Generate 1-3 random detections
            const count = Math.floor(Math.random() * 3) + 1;
            const newDetections = Array.from({ length: count }).map(() =>
                generateRandomDetection(videoWidth, videoHeight)
            );

            setDetections(newDetections);

            // Update stats
            setStats(prev => {
                const speeds = newDetections.map(d => d.speed);
                const currentMax = Math.max(...speeds, 0);
                const typeCounts = newDetections.reduce((acc, curr) => {
                    acc[curr.type] = (acc[curr.type] || 0) + 1;
                    return acc;
                }, {});

                const newTotal = prev.totalDetected + newDetections.length;
                const newVehicleCounts = { ...prev.vehicleCounts };
                Object.entries(typeCounts).forEach(([type, count]) => {
                    if (newVehicleCounts[type] !== undefined) {
                        newVehicleCounts[type] += count;
                    }
                });

                // Simple running average approximation
                const newAvgSpeed = Math.floor((prev.averageSpeed * prev.totalDetected + speeds.reduce((a, b) => a + b, 0)) / newTotal) || 0;

                return {
                    totalDetected: newTotal,
                    averageSpeed: newAvgSpeed,
                    maxSpeed: Math.max(prev.maxSpeed, currentMax),
                    vehicleCounts: newVehicleCounts
                };
            });

        }, 1000); // 1-second update interval

        return () => clearInterval(intervalRef.current);
    }, [isActive, videoWidth, videoHeight]);

    return { detections, stats };
};
