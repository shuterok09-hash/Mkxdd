import hardware from "./hardware-catalog.json";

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
  priceSource?: "simulation";
  catalogSource?: "techapi" | "techfuelhq";
  releaseYear?: number | null;
  verified?: boolean;
  sourceUrls?: string[];
  imageLicense?: string;
  imageAttribution?: string;
  imageUrl?: string;
  imageSource?: string;
  accent: string;
  short: string;
  specs: string[];
  watts?: number;
  socket?: string;
  ramType?: string;
  cpuScore?: number;
  gpuScore?: number;
  performanceTier?: string;
  chipset?: string;
  supportedChipsets?: string[];
  formFactor?: string;
  supportsFormFactors?: string[];
  gpuLengthMm?: number;
  maxGpuLengthMm?: number;
  maxCpuCoolerMm?: number;
  coolerHeightMm?: number;
  coolerType?: string;
  coolerSize?: number;
  supportedSockets?: string[];
  storageInterface?: string;
  capacityGb?: number;
  source?: string | null;
  lastVerified?: string | null;
  notes?: string;
};

type RawPart = Record<string, any>;
type RawHardware = Record<string, RawPart[]> & { _meta: Record<string, any> };
const raw = hardware as unknown as RawHardware;

const productArt: Record<string, { imageUrl: string; imageSource: string }> = {
  "cpu-cu7-265k": {
    imageUrl: "https://cdn.visaovip.com/img/prod/processador-intel-core-ultra-7-265k-socket-lga-1851-30mb/48620/686254.jpg",
    imageSource: "https://www.visaovip.com/prod/cpu-intel/processador-intel-core-ultra-7-265k-socket-lga-1851-30mb/48620/"
  },
  "gpu-rtx-5080-fe": {
    imageUrl: "https://www.officinadigitale.com/46762-thickbox_default/nvidia-geforce-rtx-5080-founders-edition.jpg",
    imageSource: "https://www.officinadigitale.com/schede-video/44581-nvidia-geforce-rtx-5080-founders-edition.html"
  },
  "gpu-nvidia-asus-rog-astral-rtx5090-o32g": {
    imageUrl: "https://ddtech.mx/assets/uploads/f6f53db7aa61c80eebbdc5c8b38473aa.png",
    imageSource: "https://ddtech.mx/producto/tarjeta-de-video-asus-rog-astral-geforce-rtx-5090-oc-edition-32gb-gddr7-512-bit-pci-express-5-0-displayport-x3-hdmi-x2-rog-astral-rtx5090-o32g-gaming?id=16821"
  },
  "psu-1000w-plat": {
    imageUrl: "https://cdn.visaovip.com/img/prod/fonte-de-alimentacao-corsair-hx1000i-1000w-atx-modular-80-plus-platinum-cp-9020259-na/40924/586502.jpg",
    imageSource: "https://www.visaovip.com/prod/fonte-de-alimentacao/fonte-atx-1000w-corsair-hx1000i-80-plus-platinum-modular-cp-9020259-na/40924/"
  },
  "cpu-r7-9800x3d": {
    imageUrl: "https://cdn.miswag.me/images/images/a0209658-3557-4c3e-8d71-c4bdece29755.webp",
    imageSource: "https://miswag.com/products/1756138553"
  },
  "gpu-rtx-5070-ti-16gb": {
    imageUrl: "https://www.jbhifi.com.au/cdn/shop/files/6d3fbe155305486f9f89d77d6f07dca3.jpg?v=1756437635",
    imageSource: "https://www.jbhifi.com.au/products/asus-tuf-gaming-geforce-rtx-5070-ti-16gb-gddr7-oc-edition"
  },
  "mb-b850-edge": {
    imageUrl: "https://thumb.pccomponentes.com/w-530-530/articles/1086/10865293/4961-msi-mpg-b850-edge-ti-wifi-caracteristicas.jpg",
    imageSource: "https://www.pccomponentes.de/msi-mpg-b850-edge-it-wifi"
  },
  "mb-x870e-hero": {
    imageUrl: "https://www.pcgameshardware.de/screenshots/1280x1024/2024/08/Asus-ROG-Crosshair-X870E-Hero-pcgh.jpg",
    imageSource: "https://www.pcgameshardware.de/Mainboard-Hardware-154107/News/Asus-ROG-Crosshair-X870E-Hero-im-Detail-1454124/"
  },
  "ram-ddr5-32gb-6000": {
    imageUrl: "https://geekd.dk/cdn/shop/files/1ae2fd8d-b215-4ef1-a4f1-14b09ba66ff5.jpg?v=1684244754",
    imageSource: "https://geekd.dk/products/g-skill-trident-z5-neo-ddr5-32gb-kit-6000mhz-cl30-ikke-ecc"
  },
  "ssd-sn850x-2tb": {
    imageUrl: "https://www.scan.co.uk/images/products/xlarge/3448882-xl-a.jpg",
    imageSource: "https://www.scan.co.uk/products/2tb-wd-black-sn850x-m2-2280-pcie-40-x4-nvme-ssd-7300mb-s-read-6600mb-s-write-pc-ps5"
  },
  "ssd-t705-2tb": {
    imageUrl: "https://www.avxperten.dk/images/product/127403/800x800/2.jpg",
    imageSource: "https://www.avxperten.dk/m-2-ssd/crucial-t705-ssd-harddisk-2tb-2-pcie-5-0-nvme.asp"
  },
  "psu-850w-gold": {
    imageUrl: "https://media.materiel.net/r900/products/MN0006192076.jpg",
    imageSource: "https://www.materiel.net/produit/202411180060.html"
  },
  "case-o11-d-evo": {
    imageUrl: "https://cdn.hstatic.net/products/200000921511/bpstore-case-lian-li-o11d-evo-rgb__8___f8a4b61c3cd34c19b51d45dcc67f7de6.jpg",
    imageSource: "https://bpstore.vn/products/case-lian-li-o11-dynamic-evo-rgb"
  },
  "cooler-arctic": {
    imageUrl: "https://geekd.dk/cdn/shop/files/e812309995756b89df2d0f3c39c51c4d.jpg?v=1736321330",
    imageSource: "https://geekd.dk/products/arctic-cooling-liquid-freezer-iii-360-black"
  }
};

const palette: Record<string, string> = {
  AMD: "#ee765f", Intel: "#74a9ff", NVIDIA: "#85c96f", "NVIDIA AIB": "#85c96f",
  "NVIDIA FE": "#85c96f", ASUS: "#a58bfa", MSI: "#ee6f7a",
  GSkill: "#8ab7fa", "G.Skill": "#8ab7fa", Corsair: "#d8b36b",
  Samsung: "#78a9e8", WD: "#d2aa68", "Western Digital": "#d2aa68",
  Crucial: "#8db7e8", Fractal: "#d1a878", "Fractal Design": "#d1a878",
  "be quiet!": "#c5a77c", NZXT: "#83aaf2"
};

const tierIndex: Record<string, number> = { entry: 0, mid: 1, high: 2, flagship: 3 };
const cpuTierScore: Record<string, number> = { entry: 0.72, mid: 0.86, high: 1, flagship: 1.16 };
const gpuTierScore: Record<string, number> = { entry: 0.62, mid: 0.82, high: 1, flagship: 1.23 };

function simulatedValue(kind: string, part: RawPart): number {
  const tier = tierIndex[part.performance_tier || "mid"] ?? 1;
  if (kind === "cpu") return [115, 190, 320, 520][tier];
  if (kind === "gpu") {
    return [190, 360, 650, 1120][tier] + (part.vram_gb >= 24 ? 120 : part.vram_gb >= 16 ? 35 : 0);
  }
  if (kind === "motherboard") {
    return ({ ITX: 220, mATX: 145, ATX: 190 } as Record<string, number>)[part.form_factor] || 190;
  }
  if (kind === "ram") return Math.round(55 + (part.capacity_gb || 32) * 2.1 + ((part.speed_mtps || 5600) - 5600) * 0.025);
  if (kind === "storage") return Math.round((part.capacity_gb || 1000) * 0.075 + (String(part.interface || "").includes("Gen5") ? 55 : 0));
  if (kind === "psu") return Math.round(55 + (part.wattage_w || 750) * 0.12 + (String(part.efficiency || "").includes("Platinum") ? 45 : 0));
  if (kind === "case") return ({ ITX: 185, mATX: 125, ATX: 155 } as Record<string, number>)[part.form_factor] || 155;
  return 100;
}

function mapPart(kind: string, part: RawPart): PCComponent {
  const categories: Record<string, ComponentCategory> = {
    cpu: "CPU", gpu: "GPU", motherboard: "Материнская плата",
    ram: "Оперативная память", storage: "Накопитель",
    psu: "Блок питания", case: "Корпус"
  };
  const category = categories[kind];
  const brand = part.vendor || "Unknown";
  const tier = part.performance_tier || "mid";
  let specs: string[] = [];
  let watts = 0;
  let cpuScore: number | undefined;
  let gpuScore: number | undefined;

  if (kind === "cpu") {
    specs = [`${part.cores} ядер / ${part.threads} потоков`, `${part.boost_ghz} ГГц Boost`, `${part.socket} · ${part.ram_type}`];
    watts = part.tdp_w || 0;
    cpuScore = cpuTierScore[tier] || 0.86;
  } else if (kind === "gpu") {
    specs = [`${part.vram_gb} ГБ VRAM`, part.pcie || "PCIe", `${part.tgp_w} Вт TGP`];
    watts = part.tgp_w || 0;
    gpuScore = gpuTierScore[tier] || 0.82;
  } else if (kind === "motherboard") {
    specs = [part.chipset, `${part.socket} · ${part.form_factor}`, `${part.ram_type} · ${part.ram_slots} DIMM`];
  } else if (kind === "ram") {
    specs = [`${part.capacity_gb} ГБ · ${part.kit}`, `${part.speed_mtps} MT/s`, `CL${part.cas_latency}`];
  } else if (kind === "storage") {
    specs = [part.capacity_gb >= 1000 ? `${part.capacity_gb / 1000} ТБ` : `${part.capacity_gb} ГБ`, part.interface, `Чтение до ${part.read_mbps} МБ/с`];
  } else if (kind === "psu") {
    specs = [`${part.wattage_w} Вт · ${part.efficiency}`, part.form_factor, part.modular];
    watts = part.wattage_w || 0;
  } else if (kind === "case") {
    specs = [`${part.form_factor} · корпус`, `GPU до ${part.max_gpu_length_mm} мм`, `Кулер CPU до ${part.max_cpu_cooler_mm} мм`];
  }

  return {
    id: part.id,
    name: part.model,
    brand,
    category,
    price: simulatedValue(kind, part),
    priceSource: "simulation",
    imageUrl: productArt[part.id]?.imageUrl,
    imageSource: productArt[part.id]?.imageSource,
    accent: palette[brand] || "#9b92f4",
    short: kind === "cpu" ? "CPU" : kind === "gpu" ? "GPU" : kind === "motherboard" ? "BOARD" : kind === "ram" ? "DDR5" : kind === "storage" ? "NVMe" : kind === "psu" ? `${part.wattage_w}W` : "CASE",
    specs: specs.filter(Boolean),
    watts,
    socket: part.socket,
    ramType: part.ram_type,
    cpuScore,
    gpuScore,
    performanceTier: tier,
    chipset: part.chipset,
    supportedChipsets: part.supported_chipsets,
    formFactor: part.form_factor,
    supportsFormFactors: part.supports_form_factors,
    gpuLengthMm: part.length_mm,
    maxGpuLengthMm: part.max_gpu_length_mm,
    maxCpuCoolerMm: part.max_cpu_cooler_mm,
    storageInterface: part.interface,
    capacityGb: part.capacity_gb,
    source: part.source || null,
    lastVerified: part.last_verified || null,
    verified: part.verified === true,
    notes: part.notes || ""
  };
}

const imported: PCComponent[] = ["cpu", "gpu", "motherboard", "ram", "storage", "psu", "case"]
  .flatMap((kind) => (raw[kind] || []).map((part) => mapPart(kind, part)));

const cooling: PCComponent[] = [
  {
    id: "cooler-arctic", name: "Liquid Freezer III 360", brand: "Arctic",
    category: "Охлаждение", price: 119, priceSource: "simulation",
    accent: "#83b9e8", short: "360",
    specs: ["СЖО 360 мм", "3 × 120 мм", "VRM-вентилятор"], watts: 8,
    coolerType: "AIO", coolerSize: 360, supportedSockets: ["AM5", "LGA1851", "LGA1700"]
  },
  {
    id: "cooler-kraken", name: "Kraken Elite 360", brand: "NZXT",
    category: "Охлаждение", price: 279, priceSource: "simulation",
    imageUrl: "https://nzxt.com/cdn/shop/files/baFbGw_ed91515a-eb4a-48b0-be49-1c0439edbdb6.png?v=1744382540&width=1000",
    imageSource: "https://nzxt.com/products/kraken-360-elite-2025",
    accent: "#d8a4ed", short: "ELITE",
    specs: ["СЖО 360 мм", "LCD-дисплей", "3 × F120P"], watts: 12,
    coolerType: "AIO", coolerSize: 360, supportedSockets: ["AM5", "LGA1851", "LGA1700"]
  },
  {
    id: "cooler-peerless", name: "Peerless Assassin 120 SE", brand: "Thermalright",
    category: "Охлаждение", price: 42, priceSource: "simulation",
    accent: "#b0b8c6", short: "AIR",
    specs: ["Воздушное охлаждение", "2 × 120 мм", "Высота 155 мм"], watts: 4,
    coolerType: "Air", coolerHeightMm: 155, supportedSockets: ["AM5", "LGA1851", "LGA1700"]
  }
];

export const components: PCComponent[] = [...imported, ...cooling];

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

export const games = [
  { id: "cyberpunk", name: "Cyberpunk 2077", base: 112 },
  { id: "warzone", name: "Call of Duty: Warzone", base: 176 },
  { id: "rdr2", name: "Red Dead Redemption 2", base: 148 },
  { id: "cs2", name: "Counter-Strike 2", base: 365 },
  { id: "hogwarts", name: "Hogwarts Legacy", base: 132 }
];

export const defaultBuild: Record<ComponentCategory, string> = {
  CPU: "cpu-r7-9800x3d",
  GPU: "gpu-rtx-5070-ti-16gb",
  "Материнская плата": "mb-b850-edge",
  "Оперативная память": "ram-ddr5-32gb-6000",
  "Накопитель": "ssd-sn850x-2tb",
  "Блок питания": "psu-850w-gold",
  "Корпус": "case-o11-d-evo",
  "Охлаждение": "cooler-arctic"
};

export function getComponent(id: string) {
  return components.find((component) => component.id === id);
}

const tierFactors: Record<string, number> = { entry: 0.72, mid: 0.86, high: 1, flagship: 1.16 };

export function estimatePerformance(
  parts: Record<ComponentCategory, string>,
  gameId: string,
  resolution: string,
  quality = "high",
  additionalComponents: PCComponent[] = []
) {
  const cpu = getComponent(parts.CPU) ?? additionalComponents.find((item) => item.id === parts.CPU);
  const gpu = getComponent(parts.GPU) ?? additionalComponents.find((item) => item.id === parts.GPU);
  const game = games.find((item) => item.id === gameId) ?? games[0];
  const resolutionFactor = resolution === "4K" ? 0.56 : resolution === "1440p" ? 0.79 : 1;
  const cpuFactor = cpu?.cpuScore ?? tierFactors[cpu?.performanceTier || "mid"] ?? 0.86;
  const gpuFactor = gpu?.gpuScore ?? tierFactors[gpu?.performanceTier || "mid"] ?? 0.86;
  const cpuLimit = resolution === "1080p" ? Math.min(1.13, 0.78 + cpuFactor * 0.22) : 1;
  const qualityFactor = quality === "ultra" ? 0.84 : quality === "low" ? 1.22 : 1;
  return Math.max(1, Math.round(game.base * gpuFactor * cpuLimit * resolutionFactor * qualityFactor));
}

export function estimatePowerRequirement(
  parts: Record<ComponentCategory, string>,
  additionalComponents: PCComponent[] = []
) {
  const cpu = getComponent(parts.CPU) ?? additionalComponents.find((item) => item.id === parts.CPU);
  const gpu = getComponent(parts.GPU) ?? additionalComponents.find((item) => item.id === parts.GPU);
  return Math.ceil(((cpu?.watts || 65) + (gpu?.watts || 0) + 150) * 1.2);
}

export const catalogMeta = {
  importedCount: imported.length,
  totalCount: components.length,
  source: String(raw._meta.publisher || "TechFuel HQ") + " PC Builder Parts Dataset (CC BY 4.0)",
  sourceUrl: "https://techfuelhq.com/tools/pc-builder/",
  sourceVersion: String(raw._meta.version || "2.1.1"),
  sourceVerified: "2026-09-29"
};
