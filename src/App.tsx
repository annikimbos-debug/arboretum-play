import { useEffect, useRef, useState, type ReactNode } from "react";

import homeActive from "./assets/homeactive.svg";
import homeIdle from "./assets/homeidle.svg";
import huntActive from "./assets/huntactive.svg";
import huntIdle from "./assets/huntidle.svg";
import ranksActive from "./assets/ranksactive.svg";
import ranksIdle from "./assets/ranksidle.svg";
import mapActive from "./assets/mapactive.svg";
import mapIdle from "./assets/mapidle.svg";
import linger from "./assets/linger.png";
import back from "./assets/back.svg";
import camera from "./assets/camera.svg";
import arrowRight from "./assets/arrowright.svg";
import check from "./assets/check.svg";
import badge from "./assets/badge.svg";
import line from "./assets/line.svg";
import fullMap from "./assets/fullmap.webp";
import dot from "./assets/dot.svg";
import geranium from "./assets/geranium.png";
import cancel from "./assets/cancel.svg";
import v1 from "./assets/v1.svg";
import v2 from "./assets/v2.svg";
import v3 from "./assets/v3.svg";
import v4 from "./assets/v4.svg";
import shutterIn from "./assets/shutterin.svg";
import shutterOut from "./assets/shutterout.svg";
import gallery from "./assets/gallery.svg";
import flip from "./assets/flip.svg";
import flower from "./assets/flower.png";

/* ───────────── content ───────────── */

type Plant = { letter: string; name: string; clue: string; fact: string; tile: string };

const PLANTS: Plant[] = [
  {
    letter: "P",
    name: "Elm Plant",
    clue: "Exit Stearns Center and walk along the sidewalk by Huntington Ave-- continue until you find the first tree in the row whose name starts with an “E”.",
    fact: "Elms (Ulmus genus, family Ulmaceae) are fast-growing deciduous or semi-deciduous trees native mostly to northern temperate regions, famous for their vase-like canopies and tough, split-resistant wood.",
    tile: "#1F3D2B",
  },
  {
    letter: "L",
    name: "Calycanthus Floridus",
    clue: "Standing across from the three maples that watch West Village G, find the Shrub whose common name is shared with a Goddess of Love.",
    fact: "Calycanthus floridus, also called Carolina allspice or sweetshrub, is a shrub native to the southeastern United States. Its leaves and fruits smell aromatic when crushed, and its burgundy-to-dark-pink flowers bloom in spring.",
    tile: "#B3122A",
  },
  {
    letter: "A",
    name: "Weeping Katsura Tree",
    clue: "This tree stands at the end of Meserve Hall; it’s romance is only matched by its sadness.",
    fact: "Weeping katsura has heart-shaped leaves on branches that dip toward the ground. In fall the leaves turn apricot yellow, and as they decay they give off a sweet smell like caramel or cotton candy.",
    tile: "#E2B93B",
  },
  {
    letter: "Y",
    name: "Callery Pear",
    clue: "This fruit-bearing tree stands between Shillman Hall and Centennial Common, providing shade for the students sitting in the picnic table and chairs beneath it.",
    fact: "Callery pear is native to East Asia and came to the U.S. in 1908 as an ornamental tree, not for its fruit. It blooms with showy white flowers in spring, but it has become invasive in many parts of the eastern U.S.",
    tile: "#2F5D3A",
  },
];

const LEADERS = [
  ["Alice Lee", 300], ["Brittney Brown", 280], ["Chloe Swan", 280], ["Dave Zhang", 280], ["Eloise Diamond", 280],
  ["Your Name", 280], ["Ur Mom", 280], ["George Orwell", 280], ["Haley Willis", 280],
] as const;

/* ───────────── pieces ───────────── */

const src = (m: string) => m;

function NavBar({ active, go }: { active: "home" | "hunt" | "ranks" | "map"; go: (p: string) => void; n?: number }) {
  const lab = (on: boolean) => (on ? "text-[#1f3d2b]" : "text-[#1f3d2b4d]");
  const L = "absolute text-[14px] leading-[24px] font-[Istok_Web]";
  return (
    <div className="absolute bottom-[15px] left-[22px] h-[71px] w-[359px]">
      <div className="absolute inset-[0_0_5.63%_0] rounded-[12px] border border-solid border-[#1f3d2b] bg-[#e6f1c0]" />
      <p className={`${L} inset-[47.89%_77.99%_2.82%_10.03%] ${lab(active === "home")}`}>Home</p>
      <p className={`${L} inset-[47.89%_53.2%_2.82%_34.82%] ${lab(active === "hunt")}`}>Hunt</p>
      <p className={`${L} inset-[47.89%_29.53%_2.82%_58.5%] ${lab(active === "ranks")}`}>Ranks</p>
      <p className={`${L} inset-[47.89%_8.08%_2.82%_82.45%] ${lab(active === "map")}`}>Map</p>
      <div className="absolute inset-[15.49%_5.85%_45.07%_11.7%] flex items-center gap-[61px]">
        <div className="relative size-[24px] shrink-0 overflow-clip">
          <div className="absolute inset-[11.5%_12.5%_12.5%_12.5%]">
            <div className="absolute inset-[-5.48%_-5.56%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={src(active === "home" ? homeActive : homeIdle)} />
            </div>
          </div>
        </div>
        <div className="relative size-[28px] shrink-0 overflow-clip">
          <div className="absolute inset-[17.71%_17.71%_11.46%_11.46%]">
            <div className="absolute inset-[-3.78%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={src(active === "hunt" ? huntActive : huntIdle)} />
            </div>
          </div>
        </div>
        <div className="relative size-[24px] shrink-0 overflow-clip">
          <div className="absolute inset-[6.67%_7.21%_7.21%_7.21%]">
            <div className="absolute inset-[-3.63%_-3.6%_-3.63%_-3.65%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={src(active === "ranks" ? ranksActive : ranksIdle)} />
            </div>
          </div>
        </div>
        <div className="relative size-[18px] shrink-0">
          <div className="absolute inset-[-4.95%_-5.56%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="block size-full max-w-none" src={src(active === "map" ? mapActive : mapIdle)} />
          </div>
        </div>
      </div>
      {/* tap targets */}
      {[
        ["Home", "home", 0],
        ["Hunt", "hunt", 1],
        ["Ranks", "ranks", 2],
        ["Map", "map", 3],
      ].map(([label, page, i]) => (
        <button
          key={page as string}
          aria-label={label as string}
          onClick={() => go(page as string)}
          className="absolute top-0 h-[67px] w-[80px]"
          style={{ left: 10 + (i as number) * 84.5 }}
        />
      ))}
    </div>
  );
}

function Img({ s, className, alt = "" }: { s: string; className?: string; alt?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} className={className} src={s} />;
}

const FONT = {
  display: "font-[DM_Serif_Display]",
  body: "font-[Istok_Web]",
  inter: "font-[Inter]",
};

const Eyebrow = ({ children, light }: { children: ReactNode; light?: boolean }) => (
  <span className={`text-xs font-semibold uppercase tracking-[0.08em] ${light ? "text-[#BFD3B8]" : "text-[#4A6B4D]"}`}>{children}</span>
);

function LetterTile({ plant, empty = false, size = 56 }: { plant?: Plant; empty?: boolean; size?: number }) {
  if (empty || !plant)
    return <div className="flex items-center justify-center rounded-[10px] border-2 border-dashed border-[#1f3d2b4d] font-[DM_Serif_Display] text-[#1f3d2b4d]" style={{ width: size, height: size * 1.2, fontSize: size * 0.6 }}>?</div>;
  return (
    <div className="flex items-center justify-center rounded-[10px] font-[DM_Serif_Display]" style={{ width: size, height: size * 1.2, fontSize: size * 0.7, background: plant.tile, color: plant.letter === "A" ? "#17261C" : "#F3EFE4" }}>
      {plant.letter}
    </div>
  );
}

function Letters({ n, size }: { n: number; size?: number }) {
  return (
    <div className="flex gap-2" role="img" aria-label={`${n} of 4 letters collected`}>
      {PLANTS.map((p, i) => (
        <LetterTile key={p.letter} plant={p} empty={i >= n} size={size} />
      ))}
    </div>
  );
}

function Primary({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[26px] bg-[#B3122A] text-base font-semibold text-white transition active:scale-[0.98]">
      {children}
    </button>
  );
}
function Secondary({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex h-11 w-full items-center justify-center rounded-[22px] border-[1.5px] border-[#2F5D3A] text-[15px] font-semibold text-[#1F3D2B] transition active:scale-[0.98]">
      {children}
    </button>
  );
}

/* ───────────── app ───────────── */

const STAGE_W = 402;
const STAGE_MIN_H = 720; // shortest layout the screens are designed to fit


// Simple illustrated profile pictures: [background, skin, hair, shirt, hair style]
const FACES: [string, string, string, string, "short" | "long" | "bun" | "curly" | "cap"][] = [
  ["#F6D88B", "#F1C9A5", "#3B2A20", "#578833", "long"],
  ["#BFD3E8", "#8D5A3C", "#1B1512", "#1F3D2B", "curly"],
  ["#F4B9B2", "#F7D7BD", "#C9792C", "#B3122A", "bun"],
  ["#CDE3C2", "#E2AE86", "#2A211C", "#3E6FA3", "short"],
  ["#E3CBEF", "#6B4429", "#0F0D0C", "#E2B93B", "long"],
  ["#FBE3A8", "#F1C9A5", "#7A4A2A", "#164F31", "short"],
  ["#C9E4E0", "#B97B54", "#251B16", "#7A5C99", "cap"],
  ["#F0CFC0", "#F7D7BD", "#1C1C1C", "#B3122A", "bun"],
  ["#D6E1B8", "#8D5A3C", "#2B1D15", "#2F5D3A", "curly"],
];

function Face({ i }: { i: number }) {
  const [bg, skin, hair, shirt, style] = FACES[i % FACES.length];
  return (
    <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill={bg} />
      <path d="M5 40c0-8 6-12 15-12s15 4 15 12z" fill={shirt} />
      {style === "long" && <path d="M10 22c0-10 4-15 10-15s10 5 10 15v8h-4V20H14v10h-4z" fill={hair} />}
      {style === "bun" && <circle cx="20" cy="7" r="4.5" fill={hair} />}
      {style === "curly" && <><circle cx="12" cy="13" r="5" fill={hair} /><circle cx="20" cy="9" r="6" fill={hair} /><circle cx="28" cy="13" r="5" fill={hair} /></>}
      <rect x="17.5" y="22" width="5" height="7" rx="2" fill={skin} />
      <ellipse cx="20" cy="17" rx="7.5" ry="8.5" fill={skin} />
      {(style === "short" || style === "bun" || style === "long") && <path d="M12 16c0-6 3.5-9 8-9s8 3 8 9c-2-3-5-4-8-4s-6 1-8 4z" fill={hair} />}
      {style === "cap" && <><path d="M11.5 15c0-6 3.5-9 8.5-9s8.5 3 8.5 9z" fill={hair} /><rect x="10" y="14" width="20" height="2.5" rx="1.2" fill={hair} /></>}
      <circle cx="17" cy="18" r="0.9" fill="#1b1b1b" /><circle cx="23" cy="18" r="0.9" fill="#1b1b1b" />
      <path d="M17.5 21.5q2.5 2 5 0" stroke="#7a3b2b" strokeWidth="0.9" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const MAP_W = 2000;
const MAP_H = 859;
const MAP_TOP = 52;
const YOU = { x: 754, y: 640 }; // where the blue dot sits on the full map

function MapView({ scale, stageH }: { scale: number; stageH: number }) {
  const MAP_VIEW_H = stageH - MAP_TOP;
  const clamp = (x: number, y: number) => ({
    x: Math.min(0, Math.max(402 - MAP_W, x)),
    y: Math.min(0, Math.max(MAP_VIEW_H - MAP_H, y)),
  });
  const [pos, setPos] = useState(() => clamp(263 - YOU.x, 458 - YOU.y));
  const drag = useRef<{ px: number; py: number; x: number; y: number } | null>(null);
  const [grabbing, setGrabbing] = useState(false);

  return (
    <div
      className="absolute left-0 right-0 touch-none select-none overflow-hidden"
      style={{ top: MAP_TOP, height: MAP_VIEW_H, cursor: grabbing ? "grabbing" : "grab" }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y };
        setGrabbing(true);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        setPos(clamp(d.x + (e.clientX - d.px) / scale, d.y + (e.clientY - d.py) / scale));
      }}
      onPointerUp={() => {
        drag.current = null;
        setGrabbing(false);
      }}
      onPointerCancel={() => {
        drag.current = null;
        setGrabbing(false);
      }}
      onWheel={(e) => setPos((p) => clamp(p.x - e.deltaX / scale, p.y - e.deltaY / scale))}
    >
      <div className="absolute left-0 top-0" style={{ width: MAP_W, height: MAP_H, transform: `translate(${pos.x}px, ${pos.y}px)` }}>
        <Img s={fullMap} className="pointer-events-none absolute inset-0 size-full max-w-none opacity-70" />
        <div className="absolute size-[21px]" style={{ left: YOU.x - 10.5, top: YOU.y - 10.5 }}>
          <div className="absolute inset-[-19.05%]"><Img s={dot} className="block size-full max-w-none" /></div>
        </div>
      </div>
    </div>
  );
}

const PAGES = ["home", "hunt", "camera", "found", "complete", "ranks", "map"];
const pageFromHash = () => {
  const h = window.location.hash.replace("#/", "");
  return PAGES.includes(h) ? h : "home";
};
const scenarioFromUrl = () => new URLSearchParams(window.location.search).get("s") ?? "fresh";

export default function App() {
  const [page, setPage] = useState(pageFromHash);
  const scenario = scenarioFromUrl();
  const go = (p: string) => {
    window.location.hash = `#/${p}`;
    setPage(p);
  };
  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const [n, setN] = useState(0); // plants found
  const [photos, setPhotos] = useState<(string | undefined)[]>([]);
  const [checking, setChecking] = useState(false);
  const [scale, setScale] = useState(1);
  const [stageH, setStageH] = useState(874);
  const fileRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false); // live camera preview is running
  const [facing, setFacing] = useState<"environment" | "user">("environment");
  const [seen, setSeen] = useState<string | undefined>(undefined);

  // scenarios jump the hunt to a state (adjusted during render, not in an effect)
  if (seen !== scenario) {
    setSeen(scenario);
    setN(scenario === "all-found" ? 4 : scenario === "halfway" ? 2 : 0);
    setPhotos([]);
    setChecking(false);
  }

  useEffect(() => {
    const fit = () => {
      const sc = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_MIN_H);
      setScale(sc);
      setStageH(window.innerHeight / sc);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  // live camera: starts on the camera screen, falls back to the phone's photo picker
  useEffect(() => {
    if (page !== "camera" || !navigator.mediaDevices?.getUserMedia) return;
    let stream: MediaStream | undefined;
    let cancelled = false;
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: facing }, audio: false })
      .then((st) => {
        if (cancelled) return st.getTracks().forEach((t) => t.stop());
        stream = st;
        if (videoRef.current) {
          videoRef.current.srcObject = st;
          videoRef.current.play().catch(() => {});
        }
        setLive(true);
      })
      .catch(() => setLive(false));
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
      setLive(false);
    };
  }, [page, facing]);

  const snap = () => {
    const v = videoRef.current;
    if (live && v && v.videoWidth) {
      const c = document.createElement("canvas");
      c.width = v.videoWidth;
      c.height = v.videoHeight;
      c.getContext("2d")?.drawImage(v, 0, 0);
      capture(c.toDataURL("image/jpeg", 0.85));
    } else {
      fileRef.current?.click(); // phones open their camera here
    }
  };

  const finalShot = page === "camera" && n >= 4;
  const idx = Math.min(n, 3);
  const cur = PLANTS[idx];
  const k = Math.max(n, 1); // plant shown on the "found" screen
  const found = PLANTS[k - 1];

  const capture = (photo?: string) => {
    if (checking) return;
    if (finalShot) {
      setChecking(true);
      setTimeout(() => {
        setChecking(false);
        go("complete");
      }, 1200);
      return;
    }
    setPhotos((p) => {
      const next = [...p];
      next[n] = photo;
      return next;
    });
    setN((v) => v + 1);
    setChecking(true);
    go("found");
    setTimeout(() => setChecking(false), 1300);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) capture(URL.createObjectURL(f));
    e.target.value = "";
  };

  /* ── screens (all drawn on a 402 × 874 stage, like the Figma frames) ── */
  let screen: ReactNode = null;
  let dark = false;

  if (page === "home") {
    screen = (
      <>
        <p className={`absolute left-[26px] top-[61px] h-[19px] w-[213px] text-[14px] text-[#164f31] ${FONT.inter}`}>NORTHEASTERN ARBORETUM</p>
        <div className={`absolute left-[25px] top-[90px] w-[349px] text-[32px] text-[#164f31] ${FONT.display}`}>
          <p className="leading-[36px]">Good afternoon!</p>
          <p className="leading-[36px]">Ready to find a plant?</p>
        </div>
        <div className="absolute left-[26px] top-[178px] z-10 flex w-[346px] flex-col items-start rounded-[12px] bg-[#1f3d2b] px-[21px] pb-[12px] pt-[12px]">
          <p className={`text-[14px] leading-[24px] text-white ${FONT.body}`}>TODAY’S HUNT</p>
          <p className={`mt-[5px] w-[295px] text-[20px] italic leading-[24px] text-white ${FONT.body}`}>{n >= 4 ? "You have every letter! Spell PLAY and take a photo of the word." : cur.clue}</p>
          <button
            onClick={() => go(n >= 4 ? "camera" : "hunt")}
            className="mt-[14px] flex h-[33px] w-[117px] items-center justify-center rounded-[12px] bg-[#e6f1c0] p-[10px] transition active:scale-95"
          >
            <span className={`w-[90px] whitespace-nowrap text-center text-[18px] font-bold leading-[24px] text-[#578833] ${FONT.body}`}>{n === 0 ? "Start Hunt" : n >= 4 ? "Last step" : "Continue"}</span>
          </button>
        </div>
        <div className="pointer-events-none absolute left-[40px] top-[385px] h-[408px] w-[323px]">
          <div className="absolute inset-0 overflow-hidden">
            <Img s={linger} className="absolute left-[-30.92%] top-[-25.17%] h-[125.17%] w-[158.09%] max-w-none" />
          </div>
        </div>
        <NavBar active="home" go={go} n={n} />
      </>
    );
  }

  if (page === "hunt") {
    screen = (
      <>
        <button onClick={() => go("home")} aria-label="Back" className="absolute left-[31px] top-[42px] size-[24px]">
          <Img s={back} className="absolute inset-0 block size-full max-w-none" />
        </button>
        <p className={`absolute left-[65px] top-[46px] h-[19px] w-[102px] text-[16px] font-bold text-[#164f31] ${FONT.inter}`}>Plant {idx + 1} of 4</p>
        {[26, 113, 200, 287].map((x, i) => (
          <div key={x} className="absolute top-[82px] h-[8px] w-[82px] rounded-[10px] transition-colors" style={{ left: x, background: i <= n ? "#1f3d2b" : "#b4b4b4" }} />
        ))}
        <div className="absolute left-[26px] top-[143px] flex w-[343px] flex-col">
          <div className="rounded-[12px] bg-[#1f3d2b] px-[21px] pb-[26px] pt-[12px]">
            <p className={`text-[14px] leading-[24px] text-white ${FONT.body}`}>THE CLUE</p>
            <p className={`mt-[5px] w-[295px] text-[20px] italic leading-[24px] text-white ${FONT.body}`}>{cur.clue}</p>
          </div>
          <button
          onClick={() => go("camera")}
          className="mt-[30px] flex h-[57px] w-[343px] shrink-0 items-center justify-center gap-[10px] rounded-[12px] border-[1.5px] border-solid border-[#1f3d2b] bg-[#c0cb9b] p-[10px] transition active:scale-[0.98]"
        >
          <span className={`whitespace-nowrap text-[20px] leading-[24px] text-black ${FONT.body}`}>{n >= 4 ? "I found all the letters! Take photo" : "I found it! Take photo"}</span>
          <span className="relative size-[24px] shrink-0 overflow-clip">
            <span className="absolute inset-[8.33%]">
              <span className="absolute inset-[-5%] block">
                <Img s={camera} className="block size-full max-w-none" />
              </span>
            </span>
          </span>
        </button>
          <div className="mt-[28px] flex flex-col gap-2">
            <span className={`text-[14px] leading-[24px] text-[#164f31] ${FONT.body}`}>YOUR LETTERS</span>
            <Letters n={n} size={44} />
          </div>
        </div>
        <NavBar active="hunt" go={go} n={n} />
      </>
    );
  }

  if (page === "camera") {
    dark = true;
    const tiles = [
      ["P", 58, 309, 72.604, 95.075, -10.43],
      ["L", 141, 313, 60.029, 87.355, 1.36],
      ["A", 207, 310, 64.083, 89.979, -4.16],
      ["Y", 276, 309, 66.18, 91.289, 5.65],
    ] as const;
    screen = (
      <>
        <div className="absolute bottom-[284px] left-[43px] top-[139px] w-[318px] overflow-hidden rounded-[12px] bg-[#1f3d2b]">
          <video ref={videoRef} playsInline muted className={`absolute inset-0 size-full object-cover ${live ? "" : "hidden"}`} style={facing === "user" ? { transform: "scaleX(-1)" } : undefined} />
          {!finalShot && !live && <Img s={geranium} className="absolute left-1/2 top-1/2 size-[364px] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover opacity-30" />}
          {checking && (
            <div className="fade absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#1b2202]/70">
              <span className="spin h-9 w-9 rounded-full border-[3px] border-white/30 border-t-white" />
              <span className={`text-sm text-white ${FONT.body}`}>{finalShot ? "Checking your word…" : "Checking your plant…"}</span>
            </div>
          )}
        </div>
        <button onClick={() => go("hunt")} aria-label="Close" className="absolute left-[24px] top-[27px] size-[41px]">
          <Img s={cancel} className="absolute inset-0 block size-full max-w-none" />
        </button>
        <p className={`absolute bottom-[237px] left-[201.5px] h-[26px] w-[299px] -translate-x-1/2 text-center text-[14px] leading-[24px] text-white ${FONT.body}`}>
          {finalShot ? "Hold up all four letters together, then snap the word PLAY!" : "Frame the whole plant. Then get a close-up of the bark or buds!"}
        </p>
        {[[v1, 58.31, 293.4, 31.377, 37.649, 2.66, 3.19, true], [v2, 319.24, 293.0, 32.844, 42.432, 2.36, 3.04, true], [v3, 55.14, 147.1, 30.924, 37.789, 2.65, 3.23, false], [v4, 322.01, 146.21, 29.172, 35.785, 2.79, 3.43, false]].map(([m, l, t, w, h, py, px, bot], i) => (
          <div key={i} className="absolute" style={{ left: l as number, [bot ? "bottom" : "top"]: t as number, width: w as number, height: h as number }}>
            <div className="absolute" style={{ inset: `-${py}% -${px}%` }}>
              <Img s={m as string} className="block size-full max-w-none" />
            </div>
          </div>
        ))}
        {finalShot && !live &&
          tiles.map(([l, x, y, w, h, deg]) => (
            <div key={l} className="absolute flex items-center justify-center" style={{ left: x, top: y, width: w, height: h }}>
              <div className="flex h-[86px] w-[58px] flex-none items-center justify-center rounded-[12px] bg-[#b0c3a980] p-[10px]" style={{ transform: `rotate(${deg}deg)` }}>
                <span className={`w-full text-[55px] leading-normal text-black ${FONT.inter}`}>{l}</span>
              </div>
            </div>
          ))}
        <button onClick={snap} aria-label="Take photo" className="absolute bottom-[34px] left-[175px] size-[77px] active:scale-95">
          <span className="absolute left-[4px] top-[4px] size-[69px]"><Img s={shutterIn} className="absolute inset-0 block size-full max-w-none" /></span>
          <span className="absolute inset-0"><span className="absolute inset-[-6.49%]"><Img s={shutterOut} className="block size-full max-w-none" /></span></span>
        </button>
        <button onClick={() => fileRef.current?.click()} aria-label="Choose from gallery" className="absolute bottom-[60px] left-[69px] size-[32px]">
          <span className="absolute inset-[-3.13%]"><Img s={gallery} className="block size-full max-w-none" /></span>
        </button>
        <button onClick={() => setFacing((f) => (f === "environment" ? "user" : "environment"))} aria-label="Flip camera" className="absolute bottom-[53px] left-[311px] h-[34.29px] w-[40px]">
          <span className="absolute inset-[-2.92%_-2.5%]"><Img s={flip} className="block size-full max-w-none" /></span>
        </button>
        <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={onFile} />
      </>
    );
  }

  if (page === "found") {
    const last = n >= 4;
    screen = (
      <>
        <p className={`absolute left-[102px] top-[78px] h-[19px] w-[222px] text-[16px] font-medium text-[#164f31] ${FONT.inter}`}>PLANT {k} of 4 FOUND</p>
        <p className={`absolute left-[102px] top-[98px] w-[270px] whitespace-nowrap leading-[normal] text-[#164f31] ${FONT.display}`} style={{ fontSize: found.name.length > 12 ? 24 : 30, top: found.name.length > 12 ? 104 : 98 }}>{found.name}</p>
        <div className="pop absolute left-[28px] top-[76px] size-[61px]" key={k}>
          <Img s={check} className="absolute inset-0 block size-full max-w-none" />
        </div>
        <div className="absolute left-[31px] top-[156px] h-[172px] w-[343px] overflow-hidden rounded-[12px] bg-[#f9ffe6]">
          {photos[k - 1] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photos[k - 1]} alt={`Your photo of the ${found.name}`} className="size-full object-cover" />
          ) : (
            <p className={`absolute left-[131px] top-[70px] text-[14px] leading-[24px] text-[#164f31] ${FONT.body}`}>Your photo.</p>
          )}
        </div>
        {!checking && (
          <div className="fade absolute inset-0">
            <div className="absolute left-[31px] top-[361px] h-[128px] w-[343px] rounded-[12px] bg-[#f9ffe6]" />
            <p className={`absolute left-[48px] top-[370px] w-[129px] text-[14px] leading-[24px] text-[#164f31] ${FONT.display}`}>Did you know?</p>
            <p className={`absolute left-[47px] top-[405px] w-[311px] text-[14px] font-bold leading-[20px] text-[#164f31] ${FONT.body}`}>{found.fact}</p>
            <div className="absolute left-[31px] top-[497px] flex items-center gap-3">
              <Letters n={k} size={34} />
            </div>
            {last ? (
              <button onClick={() => go("camera")} className="absolute bottom-[108px] left-[23px] flex h-[57px] w-[358px] items-center justify-center gap-[10px] rounded-[12px] border-[1.5px] border-solid border-[#1f3d2b] bg-[#c0cb9b] p-[10px] transition active:scale-[0.98]">
                <span className={`whitespace-nowrap text-[20px] leading-[24px] text-black ${FONT.body}`}>I found all the letters! Take photo</span>
                <span className="relative size-[24px] shrink-0 overflow-clip">
                  <span className="absolute inset-[8.33%]"><span className="absolute inset-[-5%] block"><Img s={camera} className="block size-full max-w-none" /></span></span>
                </span>
              </button>
            ) : (
              <button onClick={() => go("hunt")} className="absolute bottom-[99px] left-[22px] flex h-[57px] w-[359px] items-center justify-center gap-[10px] rounded-[12px] border-[1.5px] border-solid border-[#1f3d2b] bg-[#1f3d2b] p-[10px] transition active:scale-[0.98]">
                <span className={`whitespace-nowrap text-[20px] leading-[24px] text-white ${FONT.body}`}>Next plant</span>
                <span className="flex items-center justify-center"><span className="-scale-y-100 rotate-180"><span className="relative block size-[24px]"><Img s={arrowRight} className="absolute inset-0 block size-full max-w-none" /></span></span></span>
              </button>
            )}
          </div>
        )}
        <NavBar active="hunt" go={go} n={n} />
      </>
    );
  }

  if (page === "ranks") {
    screen = (
      <>
        <p className={`absolute left-[25px] top-[90px] w-[349px] text-[32px] leading-[36px] text-[#164f31] ${FONT.display}`}>Leaderboard</p>
        <div className="absolute left-[31px] top-[187px] w-[343px] rounded-[12px] bg-[#f9ffe6]" style={{ height: Math.min(498, stageH - 187 - 102) }} />
        <div className="absolute left-[31px] top-[207px] flex w-[343px] flex-col gap-[8px] overflow-y-auto" style={{ height: Math.min(478, stageH - 207 - 112) }}>
          {LEADERS.map(([name, pts], i) => (
            <div key={name} className="relative h-[46px] w-full shrink-0">
              <div className="absolute left-[51px] size-[40px] overflow-hidden rounded-full"><Face i={i} /></div>
              <div className="absolute left-[16px] top-[10px] size-[20px]"><Img s={badge} className="absolute inset-0 block size-full max-w-none" /></div>
              <div className={`absolute left-[106px] top-0 flex h-[20px] w-[141px] flex-col justify-center text-[14px] text-black ${FONT.body}`}><p className="leading-[24px]">{name}</p></div>
              <div className={`absolute left-[106px] top-[20px] flex h-[20px] w-[141px] flex-col justify-center text-[12px] text-[#1f3d2b] ${FONT.body}`}><p className="leading-[24px]">{pts} points</p></div>
              <div className={`absolute left-[23px] top-[9px] flex h-[24px] flex-col justify-center whitespace-nowrap text-[12px] text-[#1f3d2b] ${FONT.body}`}><p className="leading-[24px]">{i + 1}</p></div>
              <div className="absolute left-0 top-[46px] h-0 w-[343px]"><div className="absolute inset-[-1px_0_0_0]"><Img s={line} className="block size-full max-w-none" /></div></div>
            </div>
          ))}
        </div>
        <NavBar active="ranks" go={go} n={n} />
      </>
    );
  }

  if (page === "map") {
    screen = (
      <>
        <MapView scale={scale} stageH={stageH} />
        <p className={`absolute left-[21px] top-[18px] h-[19px] w-[286px] text-[16px] font-bold text-[#164f31] ${FONT.inter}`}>NORTHEASTERN ARBORETUM</p>
        <NavBar active="map" go={go} n={n} />
      </>
    );
  }

  if (page === "complete") {
    const leaves = [
      ["24px", 6, 0, "#E2B93B", 22], ["80px", 5, 1.2, "#B3122A", 18], ["130px", 7, 0.5, "#4F7F52", 24], ["188px", 5.5, 2.4, "#D9822B", 20],
      ["240px", 6.5, 0.9, "#E2B93B", 22], ["290px", 5.2, 3, "#6FA365", 18], ["334px", 6.8, 1.8, "#B3122A", 24], ["52px", 7.2, 3.6, "#4F7F52", 20],
    ] as const;
    screen = (
      <div className="relative h-full overflow-y-auto overflow-x-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {leaves.map(([left, dur, delay, fill, s], i) => (
            <span key={i} className="absolute top-0" style={{ left, animation: `fall ${dur}s linear ${delay}s infinite` }}>
              <svg width={s} height={s} viewBox="0 0 24 24"><path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14z" fill={fill} /></svg>
            </span>
          ))}
        </div>
        <div className="relative flex flex-col items-center px-6 pb-44 pt-[84px] text-center">
          <Eyebrow>Hunt complete</Eyebrow>
          <div className="mt-9 h-[230px] w-[160px] origin-bottom" style={{ animation: "boing 2.2s ease-in-out infinite" }}>
            <Img s={flower} alt="A flower celebrating" className="h-full w-full object-contain object-bottom" />
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-[#1F3D2B]" style={{ animation: "pop .7s ease-out .2s both" }}>You spelled PLAY!</h1>
          <p className="mt-3 max-w-[300px] text-base leading-[1.45] text-[#2E3F32]">All 4 plants found, one letter each.</p>


          <div className="mt-5 flex gap-3">
            {PLANTS.map((p, i) => (
              <div key={p.letter} className="flex flex-col items-center gap-1">
                <div className="flex h-[72px] w-16 items-center justify-center rounded-2xl font-display text-[42px] font-semibold" style={{ background: p.tile, color: p.letter === "A" ? "#17261C" : "#F3EFE4", animation: `pop .5s ease-out ${0.8 + i * 0.2}s both, hop 1.8s ease-in-out ${1.4 + i * 0.2}s infinite` }}>
                  {p.letter}
                </div>
                <span className="text-[11px] text-[#5A6558]">Plant {i + 1}</span>
              </div>
            ))}
          </div>

          
        </div>

        <button onClick={() => go("home")} className="absolute bottom-[99px] left-[22px] flex h-[57px] w-[359px] items-center justify-center rounded-[12px] border-[1.5px] border-solid border-[#1f3d2b] bg-[#1f3d2b] p-[10px] transition active:scale-[0.98]">
          <span className={`whitespace-nowrap text-[20px] leading-[24px] text-white ${FONT.body}`}>Back to home</span>
        </button>
        <NavBar active="hunt" go={go} />
      </div>
    );
  }



  return (
    <div className="arb fixed inset-0 overflow-hidden" style={{ background: dark ? "#1b2202" : "#e8f1c5" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;700&family=Istok+Web:ital,wght@0,400;0,700;1,400&family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,500&display=swap');
        .arb { font-family: 'Inter', system-ui, sans-serif; color: #17261C; }
        .arb button { font-family: inherit; }
        .arb .font-display { font-family: 'Fraunces', Georgia, serif; }
        @keyframes fall{0%{transform:translate(0,-40px) rotate(0)}50%{transform:translate(26px,420px) rotate(270deg)}100%{transform:translate(-12px,1200px) rotate(540deg)}}
        @keyframes boing{0%,100%{transform:translateY(0) scale(1,1)}12%{transform:translateY(0) scale(1.06,.94)}40%{transform:translateY(-26px) scale(.97,1.04)}70%{transform:translateY(0) scale(1.04,.96)}}
        @keyframes wave{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
        @keyframes pop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.08);opacity:1}100%{transform:scale(1);opacity:1}}
        @keyframes twinkle{0%,100%{transform:scale(.5);opacity:.4}50%{transform:scale(1.15);opacity:1}}
        @keyframes hop{0%,60%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-10px) rotate(-5deg)}}
        @keyframes fadein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        @keyframes spin{to{transform:rotate(360deg)}}
        .arb .pop{animation:pop .5s ease-out both}
        .arb .fade{animation:fadein .3s ease-out both}
        .arb .spin{animation:spin .8s linear infinite}
        @media (prefers-reduced-motion: reduce){.arb *{animation:none!important}}
      `}</style>
      <div
        className="absolute left-1/2 top-0 origin-top"
        style={{ width: STAGE_W, height: stageH, transform: `translateX(-50%) scale(${scale})` }}
      >
        {screen}
      </div>
    </div>
  );
}
