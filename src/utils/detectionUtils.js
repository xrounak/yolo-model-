export const VEHICLE_TYPES = ['Car', 'Bike', 'Truck', 'Bus'];
export const BRANDS = ['Honda', 'Maruti', 'Toyota', 'Ford', 'Tata', 'Hyundai'];

export const generateRandomDetection = (width, height) => {
    const type = VEHICLE_TYPES[Math.floor(Math.random() * VEHICLE_TYPES.length)];
    const brand = BRANDS[Math.floor(Math.random() * BRANDS.length)];

    // Random position and size
    const boxW = Math.floor(Math.random() * (width * 0.3)) + 50;
    const boxH = Math.floor(Math.random() * (height * 0.3)) + 50;
    const x = Math.floor(Math.random() * (width - boxW));
    const y = Math.floor(Math.random() * (height - boxH));

    return {
        id: Date.now() + Math.random(),
        type,
        brand,
        speed: Math.floor(Math.random() * 60) + 30, // 30-90 km/h
        confidence: (Math.random() * 0.2 + 0.8).toFixed(2), // 0.80 - 1.00
        plate: `IND ${String.fromCharCode(65 + Math.random() * 26)}${String.fromCharCode(65 + Math.random() * 26)} ${Math.floor(10 + Math.random() * 89)} ${Math.floor(1000 + Math.random() * 8999)}`,
        box: { x, y, width: boxW, height: boxH }
    };
};
