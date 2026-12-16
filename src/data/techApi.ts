import type { ComponentCategory, PCComponent } from "./components";

export const TECH_API_BASE = "https://gettechapi.github.io/TechAPI/v1";
export const TECH_API_ATTRIBUTION = "Data from TechAPI (https://github.com/GetTechAPI/TechAPI), CC BY-SA 4.0";

export type TechApiKind = "cpus" | "gpus";
export type TechApiIndexEntry = {
  slug: string;
  name: string;
  brand?: string | null;
  year?: number | null;
  cores?: number | null;
  threads?: number | null;
  socket_slug?: string | null;
  memory_gb?: number | null;
};

type TechApiSearchPayload = {
  fields?: string[];
  rows?: unknown[][];
};

type TechApiDetail = {
  slug: string;
  name: string;
  manufacturer?: { slug?: string; name?: string; url?: string };
  release_date?: string | null;
  segment?: string | null;
  architecture?: string | null;
  socket?: string | null;
  socket_slug?: string | null;
  cores?: number | null;
  threads?: number | null;
  boost_clock_ghz?: number | null;
  tdp_w?: number | null;
  max_tdp_w?: number | null;
  memory_support?: string | null;
  msrp_usd?: number | null;
  memory_gb?: number | null;
  memory_type?: string | null;
  fp32_tflops?: number | null;
  pcie_version?: string | null;
  score?: {
    overall?: number | null;
    single?: { percentile?: number | null; tier?: string | null };
    graphics?: { percentile?: number | null; tier?: string | null };
  };
  verified?: boolean;
  url?: string;
  source_urls?: string[];
  image_url?: string | null;
  image_license?: string | null;
  image_attribution?: string | null;
};

const palette: Record<string, string> = {
  amd: "#ee765f",
  intel: "#74a9ff",
  nvidia: "#85c96f",
  apple: "#c5c8d0",
  qualcomm: "#8bb4ff",
  arm: "#8bb4ff"
};

function brandName(value?: string | null): string {
  if (!value) return "Unknown";
  const known: Record<string, string> = {
    amd: "AMD", intel: "Intel", nvidia: "NVIDIA", apple: "Apple",
    qualcomm: "Qualcomm", arm: "ARM", via: "VIA", ibm: "IBM"
  };
  return known[value.toLowerCase()] ?? value.split(/[-_ ]+/).map((part) => part[0]?.toUpperCase() + part.slice(1)).join(" ");
}

function toTier(percentile?: number | null): string {
  if (percentile == null) return "mid";
  if (percentile >= 88) return "flagship";
  if (percentile >= 64) return "high";
  if (percentile >= 32) return "mid";
  return "entry";
}

function performanceFactor(percentile?: number | null): number {
  if (percentile == null || !Number.isFinite(percentile)) return 0.86;
  return Math.max(0.35, Math.min(1.75, 0.56 + percentile * 0.011));
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`TechAPI request failed (${response.status}): ${url}`);
  return response.json() as Promise<T>;
}

/**
 * Loads the compact, columnar TechAPI index. The API's search files are shaped as
 * { fields: [...], rows: [[...], ...] }; this keeps the initial browser payload small.
 */
export async function fetchTechApiIndex(kind: TechApiKind): Promise<TechApiIndexEntry[]> {
  const payload = await getJson<TechApiSearchPayload>(`${TECH_API_BASE}/${kind}/search.json`);
  if (!Array.isArray(payload.fields) || !Array.isArray(payload.rows)) {
    throw new Error(`Unexpected TechAPI ${kind} search index format`);
  }

  const entries = payload.rows.map((row) => {
    const record = Object.fromEntries(payload.fields!.map((field, index) => [field, row[index]]));
    return record as TechApiIndexEntry;
  });

  if (kind === "cpus") {
    // Socketed parts are the relevant set for a conventional DIY desktop build.
    return entries.filter((entry) => Boolean(entry.slug && entry.name && entry.socket_slug));
  }
  return entries.filter((entry) => Boolean(entry.slug && entry.name && Number(entry.memory_gb) > 0));
}

export function previewTechApiPart(kind: TechApiKind, entry: TechApiIndexEntry): PCComponent {
  const category: ComponentCategory = kind === "cpus" ? "CPU" : "GPU";
  const brand = brandName(entry.brand);
  const specs = kind === "cpus"
    ? [
        entry.cores != null ? `${entry.cores} ядер` : "CPU",
        entry.threads != null ? `${entry.threads} потоков` : entry.socket_slug || "Сокет не указан"
      ]
    : [
        entry.memory_gb != null ? `${entry.memory_gb} ГБ VRAM` : "GPU",
        entry.year ? `Модель ${entry.year} года` : "Графический процессор"
      ];

  return {
    id: `techapi:${kind}:${entry.slug}`,
    name: entry.name,
    brand,
    category,
    price: 0,
    accent: palette[(entry.brand || "").toLowerCase()] || "#9b92f4",
    short: kind === "cpus" ? "CPU" : "GPU",
    specs,
    catalogSource: "techapi",
    releaseYear: entry.year ?? null,
    source: `https://gettechapi.github.io/TechAPI/v1/${kind}/${entry.slug}/index.json`
  };
}

export async function fetchTechApiPart(kind: TechApiKind, slug: string): Promise<PCComponent> {
  const detail = await getJson<TechApiDetail>(`${TECH_API_BASE}/${kind}/${slug}/index.json`);
  const brand = detail.manufacturer?.name || brandName(detail.manufacturer?.slug);
  const year = detail.release_date ? Number(detail.release_date.slice(0, 4)) : null;
  const cpu = kind === "cpus";
  const percentile = cpu ? detail.score?.single?.percentile : detail.score?.graphics?.percentile;
  const tier = toTier(percentile);
  const benchmarkFactor = performanceFactor(percentile);
  const watts = cpu ? (detail.max_tdp_w ?? detail.tdp_w ?? 65) : (detail.tdp_w ?? 0);
  const ramType = detail.memory_support?.match(/DDR[345]/i)?.[0]?.toUpperCase();
  const specs = cpu
    ? [
        detail.cores != null ? `${detail.cores} ядер / ${detail.threads ?? "—"} потоков` : "Число ядер не указано",
        detail.boost_clock_ghz != null ? `Boost ${detail.boost_clock_ghz} ГГц` : detail.architecture || "Архитектура не указана",
        detail.socket || "Сокет не указан"
      ]
    : [
        detail.memory_gb != null ? `${detail.memory_gb} ГБ ${detail.memory_type || "VRAM"}` : "Объём памяти не указан",
        detail.architecture || "Архитектура не указана",
        detail.tdp_w != null ? `${detail.tdp_w} Вт TDP` : detail.pcie_version || "Характеристики уточняются"
      ];

  return {
    id: `techapi:${kind}:${detail.slug}`,
    name: detail.name,
    brand,
    category: cpu ? "CPU" : "GPU",
    price: detail.msrp_usd != null ? Math.max(1, Math.round(detail.msrp_usd)) : (tier === "flagship" ? 600 : tier === "high" ? 350 : tier === "mid" ? 180 : 90),
    priceSource: "simulation",
    imageUrl: detail.image_url || undefined,
    imageSource: detail.source_urls?.[0] || undefined,
    imageLicense: detail.image_license || undefined,
    imageAttribution: detail.image_attribution || undefined,
    accent: palette[detail.manufacturer?.slug || ""] || "#9b92f4",
    short: cpu ? "CPU" : "GPU",
    specs,
    watts,
    socket: detail.socket || undefined,
    ramType,
    cpuScore: cpu ? benchmarkFactor : undefined,
    gpuScore: cpu ? undefined : benchmarkFactor,
    performanceTier: tier,
    source: detail.source_urls?.[0] || detail.url || null,
    sourceUrls: detail.source_urls || [],
    releaseYear: year,
    verified: detail.verified ?? false,
    catalogSource: "techapi",
    notes: detail.segment ? `Segment: ${detail.segment}` : detail.architecture || ""
  };
}
