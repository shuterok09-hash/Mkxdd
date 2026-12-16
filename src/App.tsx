import { useEffect, useMemo, useState } from "react";
import { fetchTechApiIndex, fetchTechApiPart, previewTechApiPart } from "./data/techApi";
import type { TechApiKind } from "./data/techApi";
import type { CSSProperties } from "react";
import type { ComponentCategory, PCComponent } from "./data/components";
import {
  categories, components, defaultBuild, estimatePerformance, estimatePowerRequirement, games, getComponent, catalogMeta
} from "./data/components";
import {
  Activity, ArrowDownUp, ArrowUpRight, Check, ChevronDown, CircuitBoard, Cpu,
  Fan, Gamepad2, Gauge, HardDrive, Layers3, MemoryStick, Monitor, Plus, Power,
  RotateCcw, Save, Search, ShieldCheck, SlidersHorizontal, Sparkles, X, Zap
} from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type * as THREE from "three";
import { useRef as useThreeRef } from "react";

const credits = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const formatEuro = (value: number) => credits.format(value) + " CR";

function CategoryIcon({ name, size = 17 }: { name: string; size?: number }) {
  const props = { size, strokeWidth: 1.8 };
  if (name === "cpu") return <Cpu {...props} />;
  if (name === "gpu") return <Layers3 {...props} />;
  if (name === "board") return <CircuitBoard {...props} />;
  if (name === "ram") return <MemoryStick {...props} />;
  if (name === "storage") return <HardDrive {...props} />;
  if (name === "power") return <Power {...props} />;
  if (name === "case") return <Monitor {...props} />;
  return <Fan {...props} />;
}

function FanUnit({ x, y, z, tint }: { x: number; y: number; z: number; tint: string }) {
  return (
    <group position={[x, y, z]}>
      <mesh>
        <torusGeometry args={[0.39, 0.055, 12, 48]} />
        <meshStandardMaterial color={tint} metalness={0.75} roughness={0.25} emissive={tint} emissiveIntensity={0.24} />
      </mesh>
      <mesh>
        <circleGeometry args={[0.31, 48]} />
        <meshStandardMaterial color="#101724" metalness={0.3} roughness={0.48} />
      </mesh>
      <mesh>
        <circleGeometry args={[0.095, 32]} />
        <meshStandardMaterial color={tint} emissive={tint} emissiveIntensity={0.55} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((blade) => (
        <mesh key={blade} rotation={[0, 0, (blade * Math.PI) / 3]} position={[0, 0, 0.018]}>
          <boxGeometry args={[0.095, 0.27, 0.025]} />
          <meshStandardMaterial color="#263448" metalness={0.55} roughness={0.36} />
        </mesh>
      ))}
    </group>
  );
}

function PCModel({ accent }: { accent: string }) {
  const rig = useThreeRef<THREE.Group>(null!);
  useFrame((state) => {
    if (rig.current) rig.current.rotation.y = -0.22 + Math.sin(state.clock.elapsedTime * 0.24) * 0.12;
  });

  return (
    <group ref={rig} position={[0, -0.04, 0]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.8, 4.45, 2.1]} />
        <meshStandardMaterial color="#141b28" metalness={0.72} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0, 1.075]}>
        <boxGeometry args={[2.62, 4.25, 0.035]} />
        <meshPhysicalMaterial color="#7894b5" transparent opacity={0.15} roughness={0.08} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0, -1.08]}>
        <boxGeometry args={[2.58, 4.22, 0.045]} />
        <meshStandardMaterial color="#0a101a" metalness={0.3} roughness={0.7} />
      </mesh>
      <mesh position={[0.02, 0.02, 0.89]}>
        <boxGeometry args={[1.8, 3.65, 0.09]} />
        <meshStandardMaterial color="#202b3c" metalness={0.48} roughness={0.52} />
      </mesh>
      <mesh position={[0.02, 0.12, 0.98]}>
        <boxGeometry args={[0.85, 1.8, 0.16]} />
        <meshStandardMaterial color={accent} metalness={0.55} roughness={0.38} />
      </mesh>
      <mesh position={[0.02, -0.85, 0.93]}>
        <boxGeometry args={[1.6, 0.44, 0.34]} />
        <meshStandardMaterial color="#313e53" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[0.02, -0.85, 1.12]}>
        <boxGeometry args={[1.38, 0.055, 0.018]} />
        <meshStandardMaterial color="#8bb4ff" emissive="#6192ff" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[-0.65, 0.82, 0.98]}>
        <boxGeometry args={[0.22, 1.08, 0.18]} />
        <meshStandardMaterial color="#d0d8e6" metalness={0.7} roughness={0.28} />
      </mesh>
      <mesh position={[-0.28, 0.82, 0.98]}>
        <boxGeometry args={[0.22, 1.08, 0.18]} />
        <meshStandardMaterial color="#d0d8e6" metalness={0.7} roughness={0.28} />
      </mesh>
      <FanUnit x={0.77} y={1.25} z={0.99} tint={accent} />
      <FanUnit x={0.77} y={0.06} z={0.99} tint={accent} />
      <FanUnit x={0.77} y={-1.13} z={0.99} tint={accent} />
      <mesh position={[0.02, 1.65, 0.91]}>
        <boxGeometry args={[1.55, 0.16, 0.28]} />
        <meshStandardMaterial color="#313d51" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0.02, 1.65, 1.07]}>
        <boxGeometry args={[1.24, 0.06, 0.025]} />
        <meshStandardMaterial color="#8e7bff" emissive="#8e7bff" emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[-1.385, 0, 0]}>
        <boxGeometry args={[0.035, 4.38, 1.98]} />
        <meshStandardMaterial color="#65738a" metalness={0.85} roughness={0.24} />
      </mesh>
      <mesh position={[1.385, 0, 0]}>
        <boxGeometry args={[0.035, 4.38, 1.98]} />
        <meshStandardMaterial color="#65738a" metalness={0.85} roughness={0.24} />
      </mesh>
      <mesh position={[0, -2.22, 0]}>
        <boxGeometry args={[2.78, 0.08, 2.08]} />
        <meshStandardMaterial color="#273448" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 2.22, 0]}>
        <boxGeometry args={[2.78, 0.08, 2.08]} />
        <meshStandardMaterial color="#273448" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function PCPreview({ gpu, pcCase }: { gpu?: PCComponent; pcCase?: PCComponent }) {
  const accent = gpu?.accent ?? "#8e7bff";
  return (
    <div className="pc-canvas">
      <div className="canvas-glow" />
      <div className="canvas-label"><span className="live-dot" /> LIVE 3D PREVIEW</div>
      <Canvas camera={{ position: [5.1, 3.2, 6.5], fov: 34 }} dpr={[1, 1.7]}>
        <ambientLight intensity={1.25} />
        <directionalLight position={[4, 7, 5]} intensity={2.2} />
        <pointLight position={[-4, 1, 2]} color="#7770ff" intensity={14} distance={11} />
        <pointLight position={[3, -1, -3]} color="#4d9dff" intensity={11} distance={10} />
        <PCModel accent={accent} />
        <OrbitControls enablePan={false} minDistance={5.5} maxDistance={10} minPolarAngle={0.55} maxPolarAngle={2.15} />
      </Canvas>
      <div className="canvas-controls"><span>DRAG TO ROTATE</span><span>SCROLL TO ZOOM</span></div>
      <div className="canvas-caption">
        <div><span className="eyebrow">INSTALLED GRAPHICS</span><strong>{gpu?.name ?? "GPU NOT SELECTED"}</strong></div>
        <span className="model-tag">{pcCase?.name ?? "CASE NOT SELECTED"}</span>
      </div>
    </div>
  );
}

function ComponentTile({ component, selected, busy, onSelect }: {
  component: PCComponent; selected: boolean; busy?: boolean; onSelect: () => void;
}) {
  const icon = categories.find((category) => category.id === component.category)?.icon ?? "cpu";
  return (
    <button className={"part-card" + (selected ? " is-selected" : "")} onClick={onSelect} disabled={busy}>
      <div className="part-visual" style={{ "--part-accent": component.accent } as CSSProperties}>
        {component.imageUrl ? (
          <img className="part-image" src={component.imageUrl} alt={component.name} title={component.imageAttribution ? component.imageAttribution + " · " + (component.imageLicense || "See source licence") : component.imageSource || component.name} loading="lazy" />
        ) : (
          <>
            <div className="part-orbit" />
            <div className="part-symbol"><CategoryIcon name={icon} size={26} /></div>
            <span className="part-mark">{component.short}</span>
          </>
        )}
        {selected && <span className="installed-mark"><Check size={12} /></span>}
      </div>
      <div className="part-copy">
        <span className="part-brand">{component.brand}</span>
        <strong>{component.name}</strong>
        <span className="part-spec">{component.specs[0]} · {component.specs[1]}{component.releaseYear ? " · " + component.releaseYear : ""}</span>
        <div className="part-card-bottom">
          <b>{component.price > 0 ? formatEuro(component.price) : component.catalogSource === "techapi" ? "DETAILS" : "—"}</b>
          <span className={selected ? "installed-text" : "install-text"}>{busy ? "ЗАГРУЗКА..." : selected ? "УСТАНОВЛЕНО" : component.catalogSource === "techapi" ? "ОТКРЫТЬ" : "УСТАНОВИТЬ"} {!busy && <ArrowUpRight size={12} />}</span>
        </div>
      </div>
    </button>
  );
}

type SavedBuild = {
  id: string;
  name: string;
  price: number;
  fps: number;
  lowFps: number;
  gpu: string;
  cpu: string;
  parts: Record<ComponentCategory, string>;
  gameId: string;
  resolution: string;
  quality: string;
};

type TechCatalogs = { CPU: PCComponent[]; GPU: PCComponent[] };

function App() {
  const [activeCategory, setActiveCategory] = useState<ComponentCategory>("GPU");
  const [search, setSearch] = useState("");
  const [selectedParts, setSelectedParts] = useState<Record<ComponentCategory, string>>(() => {
    try {
      const stored = localStorage.getItem("rigforge:build");
      return stored ? { ...defaultBuild, ...JSON.parse(stored) } : defaultBuild;
    } catch { return defaultBuild; }
  });
  const [externalComponents, setExternalComponents] = useState<PCComponent[]>(() => {
    try { return JSON.parse(localStorage.getItem("rigforge:external-components") || "[]") as PCComponent[]; }
    catch { return []; }
  });
  const [techCatalogs, setTechCatalogs] = useState<TechCatalogs>({ CPU: [], GPU: [] });
  const [techStatus, setTechStatus] = useState<"loading" | "ready" | "partial" | "error">("loading");
  const [techError, setTechError] = useState("");
  const [detailsLoading, setDetailsLoading] = useState("");
  const [catalogPage, setCatalogPage] = useState(0);
  const [gameId, setGameId] = useState("cyberpunk");
  const [resolution, setResolution] = useState("1440p");
  const [quality, setQuality] = useState("high");
  const [benchmarkDone, setBenchmarkDone] = useState(false);
  const [savedBuilds, setSavedBuilds] = useState<SavedBuild[]>(() => {
    try { return JSON.parse(localStorage.getItem("rigforge:saved-builds") || "[]") as SavedBuild[]; }
    catch { return []; }
  });
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => { localStorage.setItem("rigforge:build", JSON.stringify(selectedParts)); }, [selectedParts]);
  useEffect(() => { localStorage.setItem("rigforge:saved-builds", JSON.stringify(savedBuilds)); }, [savedBuilds]);
  useEffect(() => { localStorage.setItem("rigforge:external-components", JSON.stringify(externalComponents)); }, [externalComponents]);

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled([fetchTechApiIndex("cpus"), fetchTechApiIndex("gpus")]).then((results) => {
      if (cancelled) return;
      const next: TechCatalogs = { CPU: [], GPU: [] };
      let failures = 0;
      if (results[0].status === "fulfilled") {
        const known = new Set(components.filter((item) => item.category === "CPU").map((item) => item.name.toLowerCase()));
        next.CPU = results[0].value.filter((entry) => !known.has(entry.name.toLowerCase())).map((entry) => previewTechApiPart("cpus", entry));
      } else { failures += 1; }
      if (results[1].status === "fulfilled") {
        const known = new Set(components.filter((item) => item.category === "GPU").map((item) => item.name.toLowerCase()));
        next.GPU = results[1].value.filter((entry) => !known.has(entry.name.toLowerCase())).map((entry) => previewTechApiPart("gpus", entry));
      } else { failures += 1; }
      setTechCatalogs(next);
      setTechStatus(failures === 2 ? "error" : failures === 1 ? "partial" : "ready");
      if (failures) setTechError("Не удалось загрузить одну из коллекций TechAPI. Основная база комплектующих остаётся доступна.");
    }).catch((error: unknown) => {
      if (!cancelled) {
        setTechStatus("error");
        setTechError(error instanceof Error ? error.message : "Ошибка подключения к TechAPI");
      }
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => { setCatalogPage(0); }, [activeCategory, search]);

  const activeItems = useMemo(() => {
    const localItems = components.filter((item) => item.category === activeCategory);
    const externalItems = activeCategory === "CPU" ? techCatalogs.CPU
      : activeCategory === "GPU" ? techCatalogs.GPU : [];
    const query = search.trim().toLowerCase();
    return [...localItems, ...externalItems].filter((item) => (
      item.name + " " + item.brand + " " + item.specs.join(" ") + " " + (item.releaseYear ?? "") + " " + (item.socket ?? "")
    ).toLowerCase().includes(query));
  }, [activeCategory, search, techCatalogs]);

  const pageSize = 42;
  const totalPages = Math.max(1, Math.ceil(activeItems.length / pageSize));
  const visibleItems = activeItems.slice(catalogPage * pageSize, (catalogPage + 1) * pageSize);
  const catalogTotal = components.length + techCatalogs.CPU.length + techCatalogs.GPU.length;

  const resolveComponent = (id: string) => getComponent(id) ?? externalComponents.find((item) => item.id === id);
  const selectedComponents = useMemo(() => categories.map((category) => resolveComponent(selectedParts[category.id])).filter(Boolean) as PCComponent[], [selectedParts, externalComponents]);
  const totalPrice = selectedComponents.reduce((sum, item) => sum + item.price, 0);
  const psu = selectedComponents.find((item) => item.category === "Блок питания");
  const gpu = selectedComponents.find((item) => item.category === "GPU");
  const cpu = selectedComponents.find((item) => item.category === "CPU");
  const motherboard = selectedComponents.find((item) => item.category === "Материнская плата");
  const memory = selectedComponents.find((item) => item.category === "Оперативная память");
  const pcCase = selectedComponents.find((item) => item.category === "Корпус");
  const cooler = selectedComponents.find((item) => item.category === "Охлаждение");
  const powerDraw = selectedComponents.filter((item) => ["CPU", "GPU", "Охлаждение"].includes(item.category)).reduce((sum, item) => sum + (item.watts ?? 0), 0) + 35;
  const requiredPower = estimatePowerRequirement(selectedParts);
  const currentGame = games.find((game) => game.id === gameId) ?? games[0];
  const fps = estimatePerformance(selectedParts, gameId, resolution, quality);
  const lowFps = Math.round(fps * 0.72);

  const compatibilityIssues = [
    cpu && motherboard && cpu.socket !== motherboard.socket ? "Сокет CPU не совпадает с материнской платой" : "",
    cpu && motherboard && cpu.supportedChipsets?.length && !cpu.supportedChipsets.includes(motherboard.chipset || "") ? "Чипсет материнской платы не указан в списке поддержки CPU" : "",
    memory && motherboard && memory.ramType !== motherboard.ramType ? "Тип памяти не поддерживается платой" : "",
    psu && (psu.watts ?? 0) < requiredPower ? "БП слабоват: рекомендуется от " + requiredPower + " Вт" : "",
    gpu && pcCase && gpu.gpuLengthMm && pcCase.maxGpuLengthMm && gpu.gpuLengthMm > pcCase.maxGpuLengthMm ? "Видеокарта длиннее корпуса: " + gpu.gpuLengthMm + " мм при лимите " + pcCase.maxGpuLengthMm + " мм" : "",
    motherboard && pcCase && pcCase.supportsFormFactors?.length && !pcCase.supportsFormFactors.includes(motherboard.formFactor || "") ? "Корпус не поддерживает форм-фактор материнской платы" : "",
    cpu && cooler && cooler.supportedSockets?.length && !cooler.supportedSockets.includes(cpu.socket || "") ? "Кулер не совместим с сокетом процессора" : "",
    cooler?.coolerHeightMm && pcCase?.maxCpuCoolerMm && cooler.coolerHeightMm > pcCase.maxCpuCoolerMm ? "Кулер не помещается по высоте в корпус" : ""
  ].filter(Boolean);

  const installPart = async (component: PCComponent) => {
    let selectedComponent = component;
    if (component.catalogSource === "techapi" && component.id.startsWith("techapi:")) {
      const [, collection, slug] = component.id.split(":");
      const existing = externalComponents.find((item) => item.id === component.id);
      if (existing) {
        selectedComponent = existing;
      } else {
        setDetailsLoading(component.id);
        setTechError("");
        try {
          selectedComponent = await fetchTechApiPart(collection as TechApiKind, slug);
          setExternalComponents((current) => [...current.filter((item) => item.id !== selectedComponent.id), selectedComponent]);
        } catch (error) {
          setTechError(error instanceof Error ? error.message : "Не удалось получить характеристики компонента");
          setDetailsLoading("");
          return;
        }
        setDetailsLoading("");
      }
    }
    setSelectedParts((current) => ({ ...current, [selectedComponent.category]: selectedComponent.id }));
    setBenchmarkDone(false);
  };

  const saveBuild = () => {
    const build: SavedBuild = {
      id: "build-" + Date.now(),
      name: "BUILD " + String(savedBuilds.length + 1).padStart(2, "0"),
      price: totalPrice, fps, lowFps,
      gpu: gpu?.name ?? "GPU не выбран",
      cpu: cpu?.name ?? "CPU не выбран",
      parts: { ...selectedParts }, gameId, resolution, quality
    };
    setSavedBuilds((current) => [...current, build]);
    setCompareOpen(true);
  };

  const resetBuild = () => {
    setSelectedParts(defaultBuild);
    setBenchmarkDone(false);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand-lockup" href="#" aria-label="RIGFORGE home">
          <div className="brand-mark"><span /><span /><span /></div>
          <div className="brand-name">RIG<span>FORGE</span><small>BUILD. BENCHMARK. REPEAT.</small></div>
        </a>
        <nav className="main-nav">
          <button className="nav-item active"><span className="nav-index">01</span> Конструктор</button>
          <button className="nav-item" onClick={() => document.getElementById("benchmark")?.scrollIntoView({ behavior: "smooth" })}><span className="nav-index">02</span> Бенчмарки</button>
          <button className="nav-item" onClick={() => setCompareOpen((open) => !open)}><span className="nav-index">03</span> Сравнение <span className="nav-count">{savedBuilds.length}</span></button>
        </nav>
        <div className="topbar-right">
          <span className="system-status"><i /> SYSTEM ONLINE</span>
          <button className="avatar-button" title="Профиль">RF</button>
        </div>
      </header>

      <main className="page-content">
        <section className="welcome-row">
          <div>
            <div className="breadcrumb"><span>WORKSPACE</span><span>/</span><b>PC BUILDER</b></div>
            <h1>Собери свою <em>легенду.</em></h1>
            <p className="welcome-subtitle">Твой компьютер. Твои правила. Никаких компромиссов.</p>
          </div>
          <div className="welcome-actions">
            <div className="build-id"><span>BUILD ID</span><b>RF-2026-001</b></div>
            <button className="ghost-button" onClick={resetBuild}><RotateCcw size={14} /> Сбросить сборку</button>
          </div>
        </section>

        <div className="workspace-grid">
          <aside className="catalog-panel panel">
            <div className="panel-heading">
              <div><span className="eyebrow">HARDWARE LIBRARY / TECHAPI</span><h2>Комплектующие <span className="muted-count">{String(catalogTotal).padStart(4, "0")}</span></h2></div>
              <button className="icon-button" title="Фильтры"><SlidersHorizontal size={16} /></button>
            </div>
            <div className="catalog-search">
              <Search size={16} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Поиск комплектующих..." />
              <kbd>⌘ K</kbd>
            </div>
            <div className="category-list">
              {categories.map((category, index) => {
                const count = components.filter((item) => item.category === category.id).length
                  + (category.id === "CPU" ? techCatalogs.CPU.length : category.id === "GPU" ? techCatalogs.GPU.length : 0);
                return (
                  <button key={category.id} className={"category-button" + (activeCategory === category.id ? " category-active" : "")} onClick={() => { setActiveCategory(category.id); setSearch(""); }}>
                    <span className="category-icon"><CategoryIcon name={category.icon} size={16} /></span>
                    <span>{category.label}</span>
                    <small>{String(count).padStart(2, "0")}</small>
                    {activeCategory === category.id && <i className="category-indicator" />}
                    {index === 0 && <span className="category-spacer" />}
                  </button>
                );
              })}
            </div>
            <div className="catalog-divider" />
            <div className="catalog-list-heading"><span>ВЫБЕРИ КОМПЛЕКТУЮЩУЮ</span><span>{String(activeItems.length).padStart(2, "0")} ITEMS</span></div>
            <div className="parts-list">
              {visibleItems.map((component) => (
                <ComponentTile
                  key={component.id}
                  component={component}
                  selected={selectedParts[component.category] === component.id}
                  busy={detailsLoading === component.id}
                  onSelect={() => void installPart(component)}
                />
              ))}
              {activeItems.length === 0 && <div className="empty-search">Ничего не найдено. Попробуй другое название.</div>}
            </div>
            {activeItems.length > pageSize && (
              <div className="catalog-pagination">
                <button disabled={catalogPage === 0} onClick={() => setCatalogPage((page) => Math.max(0, page - 1))}>НАЗАД</button>
                <span>{catalogPage + 1} / {totalPages} · {activeItems.length} МОДЕЛЕЙ</span>
                <button disabled={catalogPage + 1 >= totalPages} onClick={() => setCatalogPage((page) => Math.min(totalPages - 1, page + 1))}>ДАЛЕЕ</button>
              </div>
            )}
            <div className="catalog-foot">
              <Sparkles size={14} />
              <span>
                {techStatus === "loading" ? "Загружаем тысячи CPU / GPU моделей..." :
                  techStatus === "error" ? "Внешний каталог недоступен · локальная база работает" :
                  techStatus === "partial" ? "TechAPI загружен частично · 129 локальных деталей доступны" :
                  "TechAPI · " + (techCatalogs.CPU.length + techCatalogs.GPU.length).toLocaleString("ru-RU") + " дополнительных моделей"}
              </span>
            </div>
            {techError && <div className="catalog-error" title={techError}>{techError}</div>}
          </aside>

          <section className="studio-column">
            <div className="studio-topline">
              <div className="studio-title"><span className="eyebrow">YOUR PERSONAL WORKSHOP</span><h2>Моя сборка <span className="live-pill">LIVE</span></h2></div>
              <div className="studio-meta"><span><i /> 8 / 8 СЛОТОВ</span><span className="meta-separator" /><span>LAST EDIT JUST NOW</span></div>
            </div>
            <PCPreview gpu={gpu} pcCase={pcCase} />
            <div className="quick-stats">
              <div className="quick-stat"><div className="quick-stat-icon violet"><Cpu size={17} /></div><div><span>PROCESSOR</span><b>{cpu?.name ?? "Не выбран"}</b></div><i className="stat-check"><Check size={12} /></i></div>
              <div className="quick-stat"><div className="quick-stat-icon green"><Layers3 size={17} /></div><div><span>GRAPHICS</span><b>{gpu?.name ?? "Не выбрана"}</b></div><i className="stat-check"><Check size={12} /></i></div>
              <div className="quick-stat"><div className="quick-stat-icon blue"><MemoryStick size={17} /></div><div><span>MEMORY</span><b>{memory?.name ?? "Не выбрана"}</b></div><i className="stat-check"><Check size={12} /></i></div>
            </div>
          </section>

          <aside className="build-panel panel">
            <div className="panel-heading build-panel-heading">
              <div><span className="eyebrow">CONFIGURATION</span><h2>Твоя система</h2></div>
              <span className={"build-complete" + (compatibilityIssues.length ? " needs-check" : "")}>{compatibilityIssues.length ? <ShieldCheck size={12} /> : <Check size={12} />} {compatibilityIssues.length ? "CHECK" : "READY"}</span>
            </div>
            <div className="build-score">
              <div className="score-orbit"><div className="score-inner"><span>BUILD</span><b>{Math.max(0, Math.min(99, Math.round((fps / 2.3) + 35)))}</b><small>/ 100</small></div></div>
              <div className="score-copy"><b>{compatibilityIssues.length ? "Нужна проверка" : "Сборка готова"}</b><span>{compatibilityIssues.length ? compatibilityIssues.length + " замечаний по совместимости" : "Конфигурация проходит базовые проверки"}</span><div className="score-bar"><i style={{ width: Math.max(12, Math.min(99, (fps / 2.3) + 35)) + "%" }} /></div></div>
            </div>
            <div className="component-summary">
              <div className="summary-head"><span>УСТАНОВЛЕННЫЕ ДЕТАЛИ</span><span>{selectedComponents.length} / 8</span></div>
              {categories.map((category) => {
                const item = getComponent(selectedParts[category.id]);
                return (
                  <button className="summary-item" key={category.id} onClick={() => setActiveCategory(category.id)}>
                    <span className="summary-item-icon"><CategoryIcon name={category.icon} size={15} /></span>
                    <span className="summary-item-copy"><small>{category.label}</small><b>{item?.name ?? "Не выбрано"}</b></span>
                    <span className="summary-item-price">{item ? formatEuro(item.price) : "—"}</span>
                  </button>
                );
              })}
            </div>
            <div className="power-box">
              <div className="power-top"><span><Zap size={14} /> РАСХОД ЭНЕРГИИ</span><b>{powerDraw} <small>W</small></b></div>
              <div className="power-track"><i style={{ width: Math.min(100, (powerDraw / Math.max(1, psu?.watts ?? 850)) * 100) + "%" }} /></div>
              <div className="power-caption"><span>Расчётное потребление</span><span>Рекомендация {requiredPower}W · PSU {psu?.watts ?? "—"}W</span></div>
            </div>
            {compatibilityIssues.length > 0 && (
              <div className="compatibility-warning"><ShieldCheck size={15} /><div><b>Проверь совместимость</b>{compatibilityIssues.map((issue) => <span key={issue}>{issue}</span>)}</div></div>
            )}
            <div className="total-block"><span>ИГРОВАЯ СТОИМОСТЬ СБОРКИ</span><b>{formatEuro(totalPrice)}</b><small>Баланс игрового каталога, не текущие цены магазинов</small></div>
            <div className="build-actions">
              <button className="primary-button" onClick={() => { setBenchmarkDone(true); document.getElementById("benchmark")?.scrollIntoView({ behavior: "smooth" }); }}><Activity size={16} /> Запустить тесты <ArrowUpRight size={15} /></button>
              <button className="secondary-button" onClick={saveBuild}><Save size={15} /> Сохранить сборку</button>
            </div>
          </aside>
        </div>

        <section className="benchmark-section panel" id="benchmark">
          <div className="benchmark-heading">
            <div><span className="eyebrow">PERFORMANCE LAB / 02</span><h2>Игровой <em>бенчмарк.</em></h2><p>Оценка производительности на основе характеристик выбранного железа.</p></div>
            <div className="benchmark-badge"><Gauge size={17} /><span>SIMULATION ENGINE <b>v0.1</b></span></div>
          </div>
          <div className="benchmark-controls">
            <label className="select-control"><span>ИГРА</span><div><Gamepad2 size={16} /><select value={gameId} onChange={(event) => { setGameId(event.target.value); setBenchmarkDone(false); }}>{games.map((game) => <option key={game.id} value={game.id}>{game.name}</option>)}</select><ChevronDown size={14} /></div></label>
            <label className="select-control"><span>РАЗРЕШЕНИЕ</span><div><Monitor size={16} /><select value={resolution} onChange={(event) => { setResolution(event.target.value); setBenchmarkDone(false); }}><option>1080p</option><option>1440p</option><option>4K</option></select><ChevronDown size={14} /></div></label>
            <label className="select-control"><span>КАЧЕСТВО</span><div><SlidersHorizontal size={16} /><select value={quality} onChange={(event) => { setQuality(event.target.value); setBenchmarkDone(false); }}><option value="low">Low</option><option value="high">High</option><option value="ultra">Ultra</option></select><ChevronDown size={14} /></div></label>
            <button className="run-benchmark" onClick={() => setBenchmarkDone(true)}><Activity size={15} /> {benchmarkDone ? "ПЕРЕСЧИТАТЬ" : "ЗАПУСТИТЬ ТЕСТ"} <ArrowUpRight size={14} /></button>
          </div>
          <div className="benchmark-result">
            <div className="fps-result"><span>ESTIMATED AVERAGE FPS</span><div><strong>{fps}</strong><small>FPS</small></div><p><i /> {currentGame.name} <span>·</span> {resolution}</p></div>
            <div className="result-chart">
              <div className="chart-top"><span>ПРОГНОЗ FPS</span><span className="chart-legend"><i /> Текущая сборка</span></div>
              <div className="bar-chart">
                {[{ label: "1080P", value: estimatePerformance(selectedParts, gameId, "1080p", quality) }, { label: "1440P", value: estimatePerformance(selectedParts, gameId, "1440p", quality) }, { label: "4K", value: estimatePerformance(selectedParts, gameId, "4K", quality) }].map((item) => (
                  <div className="chart-row" key={item.label}><span>{item.label}</span><div className="chart-track"><i style={{ width: Math.min(100, item.value / 4) + "%" }} /></div><b>{item.value} FPS</b></div>
                ))}
              </div>
              <div className="chart-footnote">* Модельная оценка, не результат реального запуска игры. Фактический FPS зависит от пресета, драйверов и сцены.</div>
            </div>
            <div className="benchmark-side-stats">
              <div><span>1% LOW</span><b>{lowFps} FPS</b><small>Modelled minimum frame rate</small></div>
              <div><span>GPU TGP</span><b>{gpu?.watts ?? 0}W</b><small>{gpu?.name ?? "GPU не выбран"}</small></div>
              <div><span>CPU TDP</span><b>{cpu?.watts ?? 0}W</b><small>{cpu?.name ?? "CPU не выбран"}</small></div>
            </div>
          </div>
          {benchmarkDone && <div className="benchmark-complete"><Check size={14} /> Расчёт завершён · Профиль производительности обновлён</div>}
        </section>

        {compareOpen && (
          <section className="compare-section panel">
            <div className="compare-heading"><div><span className="eyebrow">BUILD ARCHIVE</span><h2>Сохранённые сборки</h2></div><button className="icon-button" onClick={() => setCompareOpen(false)}><X size={17} /></button></div>
            {savedBuilds.length === 0 ? <p className="empty-compare">Сохрани текущую конфигурацию, чтобы сравнить её с другими сборками.</p> : (
              <div className="compare-grid">
                {savedBuilds.map((build) => <div className="compare-card" key={build.id}>
                  <span>{build.name}</span><b>{formatEuro(build.price)}</b>
                  <strong>{build.fps} <small>FPS</small></strong><small>1% low: {build.lowFps} FPS</small>
                  <small>{build.gpu}</small><small>{build.cpu}</small>
                  <div className="compare-card-actions">
                    <button onClick={() => { setSelectedParts(build.parts); setGameId(build.gameId); setResolution(build.resolution); setQuality(build.quality); setCompareOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Загрузить</button>
                    <button onClick={() => setSavedBuilds((current) => current.filter((item) => item.id !== build.id))}>Удалить</button>
                  </div>
                </div>)}
              </div>
            )}
          </section>
        )}

        <footer className="footer"><div className="footer-brand"><div className="brand-mark mini"><span /><span /><span /></div><b>RIGFORGE</b><span>PC BUILDING SIMULATOR</span></div><span>EARLY ACCESS · BUILD 0.1.0</span><span>MADE FOR HARDWARE ENTHUSIASTS <Sparkles size={12} /></span></footer>
      </main>
    </div>
  );
}

export default App;
