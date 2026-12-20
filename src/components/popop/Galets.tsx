import { useEffect, useRef, useState } from "react";
import MiniGameBackButton from "./MiniGameBackButton";

type GaletsProps = {
  onEnd: (score: number, performance: number, bonusXp?: number) => void;
  onBack: () => void;
};

const L = 8;
const H = 14;
const FORMES = [
  { c: [[0, 0], [1, 0]], t: "#e07a5f", p: 3 },
  { c: [[0, 0], [1, 1]], t: "#8d6cab", p: 2 },
  { c: [[0, 0], [1, 0], [2, 0]], t: "#3d9a8b", p: 3 },
  { c: [[0, 0], [0, 1], [1, 1]], t: "#e3a72f", p: 4 },
  { c: [[0, 0], [1, 1], [2, 0]], t: "#4a7fc1", p: 2 },
  { c: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 0]], t: "#c9577a", p: 1 },
];

const RECORD_KEY = "galets-record";

function tirer() {
  let n = Math.random() * FORMES.reduce((s, f) => s + f.p, 0);
  const f = FORMES.find((f) => (n -= f.p) < 0) || FORMES[0];
  return { c: f.c.map((a) => [...a]), t: f.t, x: 3, y: 0 };
}

type Piece = { c: number[][]; t: string; x: number; y: number };
type Board = string[][];

export default function Galets({ onEnd, onBack }: GaletsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nextRef = useRef<HTMLCanvasElement | null>(null);
  const scoreRef = useRef(0);
  const linesRef = useRef(0);
  const jaugeRef = useRef(0);
  const stateRef = useRef<"accueil" | "jeu" | "pause" | "fin">("accueil");
  const recordRef = useRef(0);
  const rafRef = useRef(0);
  const loopRef = useRef<(t: number) => void>(() => {});
  const [score, setScore] = useState(0);
  const [niveau, setNiveau] = useState(1);
  const [record, setRecord] = useState(0);
  const [vague, setVague] = useState(0);
  const [message, setMessage] = useState(
    "Remplis des rangées entières. Sur le plateau, glisse à gauche ou à droite pour déplacer, touche pour tourner, glisse vers le bas pour lâcher.",
  );
  const [buttonLabel, setButtonLabel] = useState("Jouer");
  const [showOverlay, setShowOverlay] = useState(true);
  const [finished, setFinished] = useState(false);
  const [showPauseBtn, setShowPauseBtn] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);

  const sizeRef = useRef(10);
  const insetRef = useRef(0);
  const grilleRef = useRef<Board | null>(null);
  const pieceRef = useRef<Piece | null>(null);
  const suivanteRef = useRef<Piece | null>(null);
  const chronoRef = useRef(0);
  const avantRef = useRef(0);

  const niveauRef = () => 1 + Math.floor(linesRef.current / 5);

  const libre = (c: number[][], px: number, py: number) =>
    c.every(([a, b]) => {
      const i = px + a;
      const j = py + b;
      return i >= 0 && i < L && j < H && !grilleRef.current![j][i];
    });

  const voile = (msg: string, btn: string) => {
    setMessage(msg);
    setButtonLabel(btn);
    setShowOverlay(true);
  };

  const nouvelle = () => {
    pieceRef.current = suivanteRef.current!;
    suivanteRef.current = tirer();
    chronoRef.current = 0;
    dessinerSuite();
    if (!libre(pieceRef.current.c, pieceRef.current.x, pieceRef.current.y)) fin();
  };

  const demarrer = () => {
    grilleRef.current = Array.from({ length: H }, () => Array(L).fill(0));
    scoreRef.current = 0;
    linesRef.current = 0;
    jaugeRef.current = 0;
    suivanteRef.current = tirer();
    stateRef.current = "jeu";
    nouvelle();
    setScore(0);
    setNiveau(niveauRef());
    setRecord(recordRef.current);
    setVague(0);
    setFinished(false);
    setShowOverlay(false);
    setShowPauseBtn(true);
  };

  const fin = () => {
    if (stateRef.current === "fin") return;
    stateRef.current = "fin";
    const battu = scoreRef.current > recordRef.current;
    if (battu) {
      recordRef.current = scoreRef.current;
      try {
        localStorage.setItem(RECORD_KEY, String(recordRef.current));
      } catch {}
    }
    setRecord(recordRef.current);
    setFinished(true);
    voile(
      `La plage est pleine. ${scoreRef.current} points${battu ? ", nouveau record !" : "."}`,
      "Rejouer",
    );
  };

  const terminer = () => {
    const performance = Math.min(
      100,
      Math.round((scoreRef.current / 15) * 100),
    );
    onEnd(scoreRef.current, performance);
  };

  const poser = () => {
    const grille = grilleRef.current!;
    pieceRef.current!.c.forEach(([a, b]) => {
      grille[pieceRef.current!.y + b][pieceRef.current!.x + a] = pieceRef.current!.t;
    });
    const reste = grille.filter((r) => r.some((v) => !v));
    const n = H - reste.length;
    while (reste.length < H) reste.unshift(Array(L).fill(0));
    grilleRef.current = reste;
    if (n) {
      scoreRef.current += [0, 100, 250, 450, 700, 1000][n] * niveauRef();
      linesRef.current += n;
      jaugeRef.current = Math.min(4, jaugeRef.current + n);
      navigator.vibrate && navigator.vibrate(30);
    }
    nouvelle();
    setScore(scoreRef.current);
    setNiveau(niveauRef());
    setVague(jaugeRef.current);
  };

  const descendre = () => {
    if (libre(pieceRef.current!.c, pieceRef.current!.x, pieceRef.current!.y + 1)) {
      pieceRef.current!.y++;
      return true;
    }
    poser();
    return false;
  };

  const agir = (a: string) => {
    if (stateRef.current !== "jeu") return;
    const p = pieceRef.current!;
    if (a === "g" || a === "d") {
      const n = p.x + (a === "g" ? -1 : 1);
      if (libre(p.c, n, p.y)) p.x = n;
    }
    if (a === "r") {
      const h = Math.max(...p.c.map((p) => p[1]));
      const c = p.c.map(([i, j]) => [h - j, i]);
      for (const d of [0, -1, 1, -2, 2])
        if (libre(c, p.x + d, p.y)) {
          p.c = c;
          p.x += d;
          break;
        }
    }
    if (a === "b") {
      if (descendre()) scoreRef.current++;
      setScore(scoreRef.current);
      dessinerSuite();
    }
    if (a === "c") {
      while (libre(p.c, p.x, p.y + 1)) {
        p.y++;
        scoreRef.current += 2;
      }
      poser();
      setScore(scoreRef.current);
      dessinerSuite();
    }
    if (a === "v" && jaugeRef.current >= 4) {
      const grille = grilleRef.current!;
      grille.splice(H - 2, 2);
      grille.unshift(Array(L).fill(0), Array(L).fill(0));
      jaugeRef.current = 0;
      scoreRef.current += 200;
      setScore(scoreRef.current);
      setVague(0);
      while (!libre(p.c, p.x, p.y)) p.y--;
      dessinerSuite();
    }
  };

  const pause = () => {
    if (stateRef.current === "jeu") {
      stateRef.current = "pause";
      voile("Partie en pause.", "Reprendre");
    }
  };

  const clavier = (e: KeyboardEvent) => {
    const a: Record<string, string> = {
      ArrowLeft: "g",
      ArrowRight: "d",
      ArrowUp: "r",
      ArrowDown: "b",
      " ": "c",
      v: "v",
    };
    if (e.key === "p") pause();
    const act = a[e.key];
    if (act && stateRef.current === "jeu") {
      e.preventDefault();
      agir(act);
    }
  };

  const poinerTouches = (el: HTMLElement | null): (() => void) => {
    if (!el) return () => {};
    let d: number | undefined;
    let i: number | undefined;
    let dernierDown = 0;
    const stop = () => {
      if (d) clearTimeout(d);
      if (i) clearInterval(i);
      d = undefined;
      i = undefined;
    };
    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      stop();
      dernierDown = performance.now();
      const a = el.dataset.a;
      if (a) agir(a);
      if ("gdb".includes(a!)) {
        d = setTimeout(() => (i = setInterval(() => agir(a!), 70)), 220);
      }
    };
    const onUp = () => stop();
    const onClick = (e: MouseEvent) => {
      if (e.detail === 0 && performance.now() - dernierDown > 500) {
        const a = el.dataset.a;
        if (a) agir(a);
      }
    };
    el.addEventListener("pointerdown", onDown as EventListener);
    el.addEventListener("pointerup", onUp as EventListener);
    el.addEventListener("pointercancel", onUp as EventListener);
    el.addEventListener("pointerleave", onUp as EventListener);
    el.addEventListener("click", onClick);
    return () => {
      stop();
      el.removeEventListener("pointerdown", onDown as EventListener);
      el.removeEventListener("pointerup", onUp as EventListener);
      el.removeEventListener("pointercancel", onUp as EventListener);
      el.removeEventListener("pointerleave", onUp as EventListener);
      el.removeEventListener("click", onClick);
    };
  };

  const boucle = (t: number) => {
    if (stateRef.current === "jeu") {
      chronoRef.current += Math.min(100, t - avantRef.current);
      if (chronoRef.current > Math.max(130, 850 * 0.86 ** (niveauRef() - 1))) {
        chronoRef.current = 0;
        descendre();
      }
    }
    avantRef.current = t;
    dessiner();
    rafRef.current = requestAnimationFrame(boucle);
  };

  const galet = (
    g: CanvasRenderingContext2D,
    px: number,
    py: number,
    t: number,
    couleur: string,
  ) => {
    g.fillStyle = couleur;
    g.beginPath();
    if (g.roundRect) g.roundRect(px + 1.5, py + 1.5, t - 3, t - 3, t * 0.38);
    else g.rect(px + 1.5, py + 1.5, t - 3, t - 3);
    g.fill();
    g.fillStyle = "rgba(255,255,255,.35)";
    g.beginPath();
    g.ellipse(px + t * 0.38, py + t * 0.32, t * 0.17, t * 0.09, -0.5, 0, 7);
    g.fill();
  };

  const dessinerSuite = () => {
    const sv = nextRef.current;
    if (!sv) return;
    const g = sv.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, 128, 88);
    const p = suivanteRef.current;
    if (!p) return;
    p.c.forEach(([a, b]) => galet(g, a * 32 + 16, b * 32 + 12, 32, p.t));
  };

  const dessiner = () => {
    const cv = canvasRef.current;
    if (!cv) return;
    const x = cv.getContext("2d");
    if (!x) return;
    const T = sizeRef.current;
    const inset = insetRef.current;
    x.clearRect(0, 0, L * T + inset * 2, H * T + inset * 2);
    const grille = grilleRef.current;
    if (!grille) return;
    grille.forEach((r, j) =>
      r.forEach((v, i) => v && galet(x, inset + i * T, inset + j * T, T, v)),
    );
    if (stateRef.current === "fin") return;
    const p = pieceRef.current;
    if (!p) return;
    let y = p.y;
    while (libre(p.c, p.x, y + 1)) y++;
    x.globalAlpha = 0.25;
    p.c.forEach(([a, b]) =>
      galet(x, inset + (p.x + a) * T, inset + (y + b) * T, T, p.t),
    );
    x.globalAlpha = 1;
    p.c.forEach(([a, b]) =>
      galet(x, inset + (p.x + a) * T, inset + (p.y + b) * T, T, p.t),
    );
  };

  const taille = () => {
    const cv = canvasRef.current;
    const sv = nextRef.current;
    if (!cv || !sv) return;
    const zone = cv.parentElement;
    if (!zone) return;
    const box = zone.getBoundingClientRect();
    if (!box || box.width <= 0 || box.height <= 0) return;
    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    const inset = isMobile ? 6 : 0;
    const mobileComfortReserve = isMobile ? 8 : 0;
    const maxCellByWidth = (box.width - 6 - inset * 2) / L;
    const maxCellByHeight =
      (box.height - 11 - inset * 2 - mobileComfortReserve) / H;
    if (maxCellByWidth <= 0) return;
    const T =
      maxCellByHeight > 0
        ? Math.min(maxCellByWidth, maxCellByHeight)
        : maxCellByWidth;
    const r = devicePixelRatio || 1;
    const canvasWidth = L * T + inset * 2;
    const canvasHeight = H * T + inset * 2;
    insetRef.current = inset;
    cv.width = Math.round(canvasWidth * r);
    cv.height = Math.round(canvasHeight * r);
    cv.style.width = `${canvasWidth}px`;
    cv.style.height = `${canvasHeight}px`;
    sizeRef.current = T;
    const x = cv.getContext("2d");
    if (!x) return;
    x.setTransform(r, 0, 0, r, 0, 0);
    sv.width = 128;
    sv.height = 88;
    dessinerSuite();
    dessiner();
  };

  useEffect(() => {
    if (!gameStarted) return;
    try {
      recordRef.current = +(localStorage.getItem(RECORD_KEY) || 0);
    } catch {}
    setRecord(recordRef.current);
    const ro = new ResizeObserver(taille);
    const zone = canvasRef.current?.parentElement;
    if (zone) ro.observe(zone);
    const resizeFrame = requestAnimationFrame(taille);
    window.addEventListener("keydown", clavier);
    const cv = canvasRef.current;
    let dep: { x: number; y0: number; t: number; bouge: boolean } | null = null;
    const onPointerDown = (e: PointerEvent) => {
      if (!cv) return;
      cv.setPointerCapture(e.pointerId);
      dep = { x: e.clientX, y0: e.clientY, t: e.timeStamp, bouge: false };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dep) return;
      const T = sizeRef.current;
      while (Math.abs(e.clientX - dep.x) >= T) {
        const s = Math.sign(e.clientX - dep.x);
        agir(s < 0 ? "g" : "d");
        dep.x += s * T;
        dep.y0 = e.clientY;
        dep.bouge = true;
      }
      if (e.clientY - dep.y0 > T * 1.5) {
        agir("c");
        dep = null;
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dep) return;
      if (
        !dep.bouge &&
        Math.abs(e.clientY - dep.y0) < sizeRef.current / 2 &&
        e.timeStamp - dep.t < 400
      )
        agir("r");
      dep = null;
    };
    const onPointerCancel = () => {
      dep = null;
    };
    if (cv) {
      cv.addEventListener("pointerdown", onPointerDown);
      cv.addEventListener("pointermove", onPointerMove);
      cv.addEventListener("pointerup", onPointerUp);
      cv.addEventListener("pointercancel", onPointerCancel);
    }
    const cleanupTouches = [
      poinerTouches(document.querySelector<HTMLElement>("[data-a='g']")),
      poinerTouches(document.querySelector<HTMLElement>("[data-a='d']")),
      poinerTouches(document.querySelector<HTMLElement>("[data-a='r']")),
      poinerTouches(document.querySelector<HTMLElement>("[data-a='b']")),
      poinerTouches(document.querySelector<HTMLElement>("[data-a='c']")),
      poinerTouches(document.querySelector<HTMLElement>("[data-a='v']")),
    ];

    avantRef.current = performance.now();
    rafRef.current = requestAnimationFrame(boucle);
    const onVis = () => document.hidden && pause();

    return () => {
      cancelAnimationFrame(rafRef.current);
      cancelAnimationFrame(resizeFrame);
      ro.disconnect();
      window.removeEventListener("keydown", clavier);
      document.removeEventListener("visibilitychange", onVis);
      if (cv) {
        cv.removeEventListener("pointerdown", onPointerDown);
        cv.removeEventListener("pointermove", onPointerMove);
        cv.removeEventListener("pointerup", onPointerUp);
        cv.removeEventListener("pointercancel", onPointerCancel);
      }
      cleanupTouches.forEach((cleanup) => cleanup());
    };
  }, [gameStarted]);

  const demarrerClick = () => {
    if (stateRef.current === "pause") {
      stateRef.current = "jeu";
      setShowOverlay(false);
      setShowPauseBtn(true);
    } else {
      demarrer();
      setGameStarted(true);
    }
  };

  if (!gameStarted) {
    return (
      <main className="relative z-20 flex flex-1 flex-col items-center min-h-0 overflow-y-auto gap-4 p-5">
        <MiniGameBackButton onBack={onBack} className="self-start shrink-0" />

        <div className="flex-1 w-full flex items-center justify-center min-h-0">
          <div className="w-full rounded-3xl bg-card/95 p-5 text-center shadow-soft">
            <h2 className="font-display text-2xl font-bold">Galets</h2>
            <p className="mt-2 text-sm text-muted-foreground">{message}</p>
            <button
              type="button"
              onClick={demarrerClick}
              className="mt-3 w-full rounded-full px-6 py-2.5 font-display font-bold shadow-soft transition active:translate-y-1 bg-primary text-primary-foreground sm:w-auto"
            >
              Commencer
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative z-20 mx-auto flex min-h-0 w-full max-w-[500px] flex-1 flex-col items-center gap-1 overflow-x-hidden overflow-y-auto px-3 py-1 select-none overscroll-none sm:px-4 sm:py-2">
      <MiniGameBackButton onBack={onBack} className="self-start" />

      <div className="w-full rounded-3xl bg-card/95 px-3 py-2 sm:p-4 shadow-soft flex flex-col sm:flex-row items-center gap-1 sm:gap-4">
        <div className="flex w-full min-w-0 flex-col items-center gap-1 text-center sm:w-auto sm:flex-1">
          <h2 className="font-display text-2xl font-bold">Galets</h2>
          <div
            id="infos"
            className="flex w-fit max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-sm leading-snug sm:text-base"
            style={{ background: "#fff7e6", color: "#14505a", borderRadius: "14px", padding: "3px 8px" }}
          >
            <span>{score} points</span>
            <span>Niveau {niveau}, record {Math.max(record, score)}</span>
            <span>Vague {vague}/4</span>
          </div>
        </div>

        <div className="flex flex-row items-center gap-1 shrink-0 sm:flex-col">
          <div className="whitespace-nowrap text-xs sm:text-sm text-muted-foreground">Pièce suivante</div>
          <div className="flex items-center gap-1">
            <canvas
              ref={nextRef}
              width={128}
              height={88}
              aria-label="Pièce suivante"
              className="h-9 w-12 sm:h-10 sm:w-14 shrink-0"
              style={{
                background: "#fff7e6",
                border: "3px solid #fff7e6",
                boxShadow: "0 5px 0 #d9a86a",
                borderRadius: "28px",
              }}
            />
            {showPauseBtn && (
              <button
                type="button"
                onClick={pause}
                aria-label="Pause"
                className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center shrink-0"
                style={{
                  fontFamily: "Nunito,system-ui,sans-serif",
                  fontWeight: 600,
                  fontSize: "1rem",
                  background: "#fff7e6",
                  color: "#14505a",
                  border: "2px solid #d9a86a",
                  borderRadius: "30px",
                  boxShadow: "0 5px 0 #d9a86a",
                }}
              >
                ⏸
              </button>
            )}
          </div>
        </div>
      </div>

      <div
        className="w-full min-h-0 flex-1 flex items-center justify-center"
        style={{ touchAction: "none" }}
      >
        <canvas
          ref={canvasRef}
          aria-label="Plateau de jeu"
          className="block box-content touch-none"
          style={{
            background: "#fff7e6e0",
            border: "3px solid #fff7e6",
            boxShadow: "0 5px 0 #d9a86a",
            borderRadius: "12px",
            width: "100%",
            height: "100%",
          }}
        />
        {showOverlay && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center p-3 text-center"
            style={{ background: "rgba(0,0,0,0.1)", borderRadius: "6px 6px 28px 28px" }}
          >
            <div
              className="max-w-[270px] rounded-[22px] px-4 py-4 sm:px-5 sm:py-6 text-center"
              style={{ background: "#fff7e6", color: "#14505a" }}
            >
              <p className="font-bold">{message}</p>
              {finished ? (
                <div className="mt-3 flex flex-col gap-2 sm:mt-4">
                  <button
                    type="button"
                    onClick={demarrerClick}
                    className="w-full rounded-full px-6 py-2.5 font-bold text-primary-foreground shadow-soft transition active:translate-y-1 bg-primary sm:w-auto"
                    style={{
                      fontFamily: "Nunito,system-ui,sans-serif",
                    }}
                  >
                    Rejouer
                  </button>
                  <button
                    type="button"
                    onClick={terminer}
                    className="w-full rounded-full border-2 border-transparent bg-primary px-6 py-2.5 font-bold text-primary-foreground shadow-soft transition active:translate-y-1 sm:w-auto"
                    style={{
                      fontFamily: "Nunito,system-ui,sans-serif",
                    }}
                  >
                    Terminer
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={demarrerClick}
                  className="mt-3 w-full rounded-full px-6 py-2.5 font-bold text-white sm:mt-4 sm:w-auto"
                  style={{
                    background: "#1f9aa3",
                    boxShadow: "0 5px 0 #1f7c86",
                    fontFamily: "Nunito,system-ui,sans-serif",
                  }}
                >
                  {buttonLabel}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div
        id="touches"
        className="w-full max-w-[360px] shrink-0"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "8px",
        }}
      >
        {[
          { a: "g", label: "Gauche", t: "◀" },
          { a: "r", label: "Tourner", t: "⟳" },
          { a: "b", label: "Descendre", t: "▼" },
          { a: "d", label: "Droite", t: "▶" },
        ].map((b) => (
          <button
            key={b.a}
            type="button"
            data-a={b.a}
            aria-label={b.label}
            className="hidden min-h-[48px] select-none touch-manipulation rounded-[16px] font-black text-base transition active:scale-[0.97] sm:flex sm:text-lg"
            style={{
              background: "#fff7e6",
              color: "#14505a",
              border: "2px solid #d9a86a",
              boxShadow: "0 4px 0 #d9a86a",
              fontFamily: "Nunito,system-ui,sans-serif",
            }}
          >
            {b.t}
          </button>
        ))}
        <button
          type="button"
          data-a="c"
          className="col-span-2 min-h-[48px] select-none touch-manipulation rounded-[16px] font-black text-base sm:text-lg transition active:scale-[0.97]"
          style={{
            background: "#fff7e6",
            color: "#14505a",
            border: "2px solid #d9a86a",
            boxShadow: "0 4px 0 #d9a86a",
            fontFamily: "Nunito,system-ui,sans-serif",
          }}
        >
          Lâcher
        </button>
        <button
          type="button"
          data-a="v"
          disabled={vague < 4}
          className="col-span-2 min-h-[48px] select-none touch-manipulation rounded-[16px] font-black text-base sm:text-lg disabled:opacity-40 transition active:scale-[0.97]"
          style={{
            background: vague >= 4 ? "#1f9aa3" : "#fff7e6",
            color: vague >= 4 ? "#fff" : "#14505a",
            border: "2px solid #d9a86a",
            boxShadow: "0 4px 0 #d9a86a",
            fontFamily: "Nunito,system-ui,sans-serif",
          }}
        >
          {vague < 4 ? `Vague ${vague}/4` : "🌊 Lancer la vague"}
        </button>
      </div>
    </main>
  );
}