export type ComponentCategory =
  | "CPU"
  | "GPU"
  | "Материнская плата"
  | "Оперативная память"
  | "Накопитель"
  | "Блок питания"
  | "Корпус"
  | "Охлаждение";

export type PCComponent = {
  id: string;
  name: string;
  brand: string;
  category: ComponentCategory;
  price: number;
  accent: string;
  short: string;
  specs: string[];
  watts?: number;
  socket?: string;
  ramType?: string;
  cpuScore?: number;
  gpuScore?: number;
  recommendedWatts?: number;
};

export const categories: { id: ComponentCategory; label: string; icon: string }[] = [
  { id: "CPU", label: "Процессоры", icon: "cpu" },
  { id: "GPU", label: "Видеокарты", icon: "gpu" },
  { id: "Материнская плата", label: "Материнские платы", icon: "board" },
  { id: "Оперативная память", label: "Оперативная память", icon: "ram" },
  { id: "Накопитель", label: "Накопители", icon: "storage" },
  { id: "Блок питания", label: "Блоки питания", icon: "power" },
  { id: "Корпус", label: "Корпуса", icon: "case" },
  { id: "Охлаждение", label: "Охлаждение", icon: "cooling" }
];

export const components: PCComponent[] = [
  {
    id: "cpu-9800x3d", name: "Ryzen 7 9800X3D", brand: "AMD", category: "CPU",
    price: 479, accent: "#ee765f", short: "X3D", specs: ["8 ядер / 16 потоков", "4.7 — 5.2 ГГц", "96 МБ 3D V-Cache"],
    watts: 120, socket: "AM5", ramType: "DDR5", cpuScore: 1.08
  },
  {
    id: "cpu-265k", name: "Core Ultra 7 265K", brand: "Intel", category: "CPU",
    price: 389, accent: "#68a7f5", short: "ULTRA", specs: ["20 ядер", "До 5.5 ГГц", "Arrow Lake"],
    watts: 125, socket: "LGA1851", ramType: "DDR5", cpuScore: 1.02
  },
  {
    id: "cpu-9600x", name: "Ryzen 5 9600X", brand: "AMD", category: "CPU",
    price: 279, accent: "#ee765f", short: "RYZEN", specs: ["6 ядер / 12 потоков", "3.9 — 5.4 ГГц", "Zen 5"],
    watts: 65, socket: "AM5", ramType: "DDR5", cpuScore: 0.91
  },
  {
    id: "gpu-5080", name: "GeForce RTX 5080", brand: "NVIDIA", category: "GPU",
    price: 1199, accent: "#83c96d", short: "RTX", specs: ["16 ГБ GDDR7", "Blackwell", "DLSS 4"],
    watts: 360, gpuScore: 1.58, recommendedWatts: 850
  },
  {
    id: "gpu-5070ti", name: "GeForce RTX 5070 Ti", brand: "NVIDIA", category: "GPU",
    price: 829, accent: "#83c96d", short: "RTX", specs: ["16 ГБ GDDR7", "Blackwell", "DLSS 4"],
    watts: 300, gpuScore: 1.28, recommendedWatts: 750
  },
  {
    id: "gpu-9070xt", name: "Radeon RX 9070 XT", brand: "AMD", category: "GPU",
    price: 699, accent: "#ee765f", short: "RADEON", specs: ["16 ГБ GDDR6", "RDNA 4", "FSR 4"],
    watts: 304, gpuScore: 1.17, recommendedWatts: 750
  },
  {
    id: "mb-x870e", name: "ROG Strix X870E-E", brand: "ASUS", category: "Материнская плата",
    price: 499, accent: "#a58bfa", short: "ROG", specs: ["AMD X870E", "AM5 · ATX", "PCIe 5.0 / Wi-Fi 7"],
    socket: "AM5", ramType: "DDR5"
  },
  {
    id: "mb-b850", name: "MAG B850 Tomahawk", brand: "MSI", category: "Материнская плата",
    price: 239, accent: "#ed6d76", short: "MAG", specs: ["AMD B850", "AM5 · ATX", "Wi-Fi 7"]
    , socket: "AM5", ramType: "DDR5"
  },
  {
    id: "mb-z890", name: "ROG Maximus Z890 Hero", brand: "ASUS", category: "Материнская плата",
    price: 629, accent: "#a58bfa", short: "HERO", specs: ["Intel Z890", "LGA1851 · ATX", "Thunderbolt 4"],
    socket: "LGA1851", ramType: "DDR5"
  },
  {
    id: "ram-dominator", name: "Dominator Titanium 32GB", brand: "Corsair", category: "Оперативная память",
    price: 149, accent: "#d8b36b", short: "DDR5", specs: ["32 ГБ · 2 × 16 ГБ", "DDR5-6000", "CL30"]
    , ramType: "DDR5"
  },
  {
    id: "ram-trident", name: "Trident Z5 Neo 64GB", brand: "G.Skill", category: "Оперативная память",
    price: 229, accent: "#8ab7fa", short: "64 GB", specs: ["64 ГБ · 2 × 32 ГБ", "DDR5-6000", "CL30"]
    , ramType: "DDR5"
  },
  {
    id: "ssd-990pro", name: "990 PRO 2TB", brand: "Samsung", category: "Накопитель",
    price: 179, accent: "#78a9e8", short: "NVMe", specs: ["2 ТБ", "PCIe 4.0 ×4", "До 7 450 МБ/с"]
  },
  {
    id: "ssd-sn850x", name: "Black SN850X 2TB", brand: "WD", category: "Накопитель",
    price: 139, accent: "#d2aa68", short: "WD_BLACK", specs: ["2 ТБ", "PCIe 4.0 ×4", "До 7 300 МБ/с"]
  },
  {
    id: "psu-darkpower", name: "Dark Power Pro 13 1000W", brand: "be quiet!", category: "Блок питания",
    price: 299, accent: "#c5a77c", short: "1000W", specs: ["1000 Вт · 80+ Titanium", "ATX 3.0", "Полностью модульный"],
    watts: 1000
  },
  {
    id: "psu-rm850", name: "RM850x 850W", brand: "Corsair", category: "Блок питания",
    price: 159, accent: "#d8b36b", short: "850W", specs: ["850 Вт · 80+ Gold", "ATX 3.1", "Полностью модульный"],
    watts: 850
  },
  {
    id: "case-o11", name: "O11D EVO RGB", brand: "Lian Li", category: "Корпус",
    price: 159, accent: "#83aaf2", short: "O11", specs: ["Двухкамерный Mid-Tower", "Панорама из стекла", "ARGB-подсветка"]
  },
  {
    id: "case-north", name: "North XL", brand: "Fractal Design", category: "Корпус",
    price: 179, accent: "#d1a878", short: "NORTH", specs: ["Full-Tower", "Деревянная фронтальная панель", "Mesh airflow"]
  },
  {
    id: "cooler-arctic", name: "Liquid Freezer III 360", brand: "Arctic", category: "Охлаждение",
    price: 119, accent: "#83b9e8", short: "360", specs: ["СЖО 360 мм", "3 × 120 мм", "VRM-вентилятор"]
  },
  {
    id: "cooler-kraken", name: "Kraken Elite 360", brand: "NZXT", category: "Охлаждение",
    price: 279, accent: "#d8a4ed", short: "ELITE", specs: ["СЖО 360 мм", "LCD-дисплей", "3 × F120P"]
  }
];

export const games = [
  { id: "cyberpunk", name: "Cyberpunk 2077", base: 112 },
  { id: "warzone", name: "Call of Duty: Warzone", base: 176 },
  { id: "rdr2", name: "Red Dead Redemption 2", base: 148 },
  { id: "cs2", name: "Counter-Strike 2", base: 365 },
  { id: "hogwarts", name: "Hogwarts Legacy", base: 132 }
];

export const defaultBuild: Record<ComponentCategory, string> = {
  CPU: "cpu-9800x3d",
  GPU: "gpu-5070ti",
  "Материнская плата": "mb-x870e",
  "Оперативная память": "ram-dominator",
  "Накопитель": "ssd-990pro",
  "Блок питания": "psu-darkpower",
  "Корпус": "case-o11",
  "Охлаждение": "cooler-arctic"
};

export function getComponent(id: string) {
  return components.find((component) => component.id === id);
}

export function estimatePerformance(
  parts: Record<ComponentCategory, string>,
  gameId: string,
  resolution: string
) {
  const cpu = getComponent(parts.CPU);
  const gpu = getComponent(parts.GPU);
  const game = games.find((item) => item.id === gameId) ?? games[0];
  const resolutionFactor = resolution === "4K" ? 0.56 : resolution === "1440p" ? 0.79 : 1;
  const cpuFactor = cpu?.cpuScore ?? 0.72;
  const gpuFactor = gpu?.gpuScore ?? 0.55;
  const cpuLimit = resolution === "1080p" ? Math.min(1.12, 0.82 + cpuFactor * 0.18) : 1;
  return Math.round(game.base * gpuFactor * cpuLimit * resolutionFactor);
}
