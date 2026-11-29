import type { PartItem } from '../types/hardware'

export const components: PartItem[] = [
    {
        id: 'cpu-1',
        name: 'AMD Ryzen 7 7800X3D',
        category: 'CPU',
        price: 364.89,
        description: 'A high performance gaming processor.',
        stock: 12,
        specs: {
            cores: '8',
            threads: '16',
            socket: 'AM5'
        }
    },
    {
        id: "cooler-1",
        name: "CPU Cooler",
        category: "Cooling",
        price: 34.90,
        description: "Thermalright Peerless Assassin CPU Cooler",
        stock: 5,
        specs: {}
    },
    {
        id: "motherboard-1",
        name: "Gigabyte B650 GAMING X AX",
        category: "Motherboard",
        price: 161.19,
        description: "Gigabyte gaming motherboard for am5 chips",
        stock: 22,
        specs: {}
    },
    {
        id: "ram-1",
        name: "G.Skill Flare RAM",
        category: "RAM",
        price: 507.99,
        description: "32 GB (2 x 16 GB) DDR5-6000 Memory",
        stock: 0,
        specs: {}
    },
    {
        id: "storage-1",
        name: "WD Black SN770 1TB NVMe SSD",
        category: "Storage",
        price: 274.89,
        description: "1 TB M.2 PCIe 4.0 Solid State Drive",
        stock: 4,
        specs: {}
    },
    {
        id: "gpu-1",
        name: "ASRock Phantom Gaming GPU",
        category: "GPU",
        price: 1008.14,
        description: "Radeon RX 7900 XTX 24 GB Video Card",
        stock: 7,
        specs: {}
    },
    {
        id: "power-1",
        name: "Gigabyte 1000 W Power Supply",
        category: "Power Supply",
        price: 105.96,
        description: "1000 W 80+ Gold Certified ATX Power Supply",
        stock: 15,
        specs: {}
    },
    {
        id: "cpu-2",
        name: "Intel Core i5-14400F",
        category: "CPU",
        price: 149.99,
        description: "Intel Core i5-14400F 10-Core Processor",
        stock: 20,
        specs: {
            cores: '10',
            threads: '16',
            socket: 'LGA1700'
        }
    },
    {
        id: "cpu-3",
        name: "AMD Ryzen 5 5600X",
        category: "CPU",
        price: 127.27,
        description: "AMD Ryzen 5 5600X 6-Core Processor",
        stock: 55,
        specs: {
            cores: '6',
            threads: '12',
            socket: 'AM4'
        }
    }
]

// For more parts add more here
// or create api link to show data somewhere else