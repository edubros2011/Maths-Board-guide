import { useState } from "react";
import { RotateCcw } from "lucide-react";

interface ChapterVisualizerProps {
  chapterNumber: number;
}

export function ChapterVisualizer({ chapterNumber }: ChapterVisualizerProps) {
  switch (chapterNumber) {
    case 1:
      return <RealNumbersLab />;
    case 2:
      return <PolynomialsLab />;
    case 3:
      return <LinearPairsLab />;
    case 4:
      return <QuadraticLab />;
    case 5:
      return <ArithmeticProgressionLab />;
    case 6:
      return <TrianglesBptLab />;
    case 7:
      return <CoordinateLab />;
    case 8:
      return <TrigonometryRatiosLab />;
    case 9:
      return <HeightDistanceLab />;
    case 10:
      return <CirclesTangentLab />;
    case 11:
      return <SectorAreaLab />;
    case 12:
      return <SolidsLab />;
    case 13:
      return <StatisticsLab />;
    case 14:
      return <ProbabilityLab />;
    default:
      return <TrianglesBptLab />;
  }
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function primeFactors(n: number): { prime: number; exp: number }[] {
  const res: { prime: number; exp: number }[] = [];
  let num = n;
  for (let p = 2; p * p <= num; p++) {
    if (num % p === 0) {
      let exp = 0;
      while (num % p === 0) {
        num /= p;
        exp++;
      }
      res.push({ prime: p, exp });
    }
  }
  if (num > 1) res.push({ prime: num, exp: 1 });
  return res;
}

function formatFactorization(n: number): string {
  const factors = primeFactors(n);
  if (factors.length === 0) return String(n);
  return factors.map((f) => (f.exp > 1 ? `${f.prime}^${f.exp}` : `${f.prime}`)).join(" × ");
}

function RealNumbersLab() {
  const [a, setA] = useState(24);
  const [b, setB] = useState(36);
  const hcf = gcd(a, b);
  const lcm = (a * b) / hcf;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Fundamental Theorem &amp; HCF–LCM Identity
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Verify HCF(a, b) × LCM(a, b) = a × b using prime powers
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setA(24);
            setB(36);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Integer a</span>
            <span className="font-mono text-blue-700 dark:text-blue-300">{a} = {formatFactorization(a)}</span>
          </div>
          <input
            type="range"
            min={6}
            max={120}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Integer b</span>
            <span className="font-mono text-blue-700 dark:text-blue-300">{b} = {formatFactorization(b)}</span>
          </div>
          <input
            type="range"
            min={6}
            max={120}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-1 tabular-nums">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">HCF (Lowest Common Powers)</div>
          <div className="text-lg font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{hcf}</div>
        </div>
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">LCM (Highest Powers)</div>
          <div className="text-lg font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{lcm}</div>
        </div>
        <div className="rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50/60 dark:bg-blue-950/40 p-3">
          <div className="text-xs text-blue-800 dark:text-blue-300">Identity Check: Product</div>
          <div className="text-lg font-mono font-semibold text-blue-900 dark:text-blue-200 mt-0.5">
            {hcf * lcm} = {a * b}
          </div>
        </div>
      </div>
    </div>
  );
}

function PolynomialsLab() {
  const [alpha, setAlpha] = useState(-1);
  const [beta, setBeta] = useState(3);

  const sum = alpha + beta;
  const prod = alpha * beta;
  const points: string[] = [];
  for (let x = -5; x <= 5; x += 0.25) {
    const y = (x - alpha) * (x - beta);
    const sx = 180 + x * 28;
    const sy = 125 - y * 10;
    if (sy >= 5 && sy <= 205) {
      points.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Quadratic Parabola &amp; Zeroes Explorer
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Move α and β to observe x-intercepts and p(x) = x² − (α+β)x + αβ
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setAlpha(-1);
            setBeta(3);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <svg viewBox="0 0 360 210" className="w-full h-48">
            <line x1="20" y1="125" x2="340" y2="125" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="180" y1="10" x2="180" y2="200" stroke="#94a3b8" strokeWidth="1.2" />
            {[-4, -3, -2, -1, 1, 2, 3, 4].map((tick) => (
              <g key={tick}>
                <line
                  x1={180 + tick * 28}
                  y1="121"
                  x2={180 + tick * 28}
                  y2="129"
                  stroke="#94a3b8"
                  strokeWidth="1"
                />
                <text
                  x={180 + tick * 28}
                  y="141"
                  textAnchor="middle"
                  className="fill-slate-500 text-[9px] font-mono"
                >
                  {tick}
                </text>
              </g>
            ))}
            {points.length > 1 && (
              <polyline
                fill="none"
                stroke="#1d4ed8"
                strokeWidth="2.5"
                strokeLinecap="round"
                points={points.join(" ")}
              />
            )}
            <circle cx={180 + alpha * 28} cy={125} r="5" fill="#059669" />
            <circle cx={180 + beta * 28} cy={125} r="5" fill="#059669" />
            <text
              x={180 + alpha * 28}
              y={114}
              textAnchor="middle"
              className="fill-emerald-700 text-[10px] font-semibold font-mono"
            >
              α={alpha}
            </text>
            <text
              x={180 + beta * 28}
              y={114}
              textAnchor="middle"
              className="fill-emerald-700 text-[10px] font-semibold font-mono"
            >
              β={beta}
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>First Zero (α)</span>
              <span className="font-mono text-emerald-700 dark:text-emerald-300">{alpha}</span>
            </div>
            <input
              type="range"
              min={-4}
              max={4}
              step={0.5}
              value={alpha}
              onChange={(e) => setAlpha(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>Second Zero (β)</span>
              <span className="font-mono text-emerald-700 dark:text-emerald-300">{beta}</span>
            </div>
            <input
              type="range"
              min={-4}
              max={4}
              step={0.5}
              value={beta}
              onChange={(e) => setBeta(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3 space-y-1 font-mono text-xs tabular-nums">
            <div className="text-slate-900 dark:text-slate-100 font-semibold">
              p(x) = x² {sum >= 0 ? `− ${sum}x` : `+ ${Math.abs(sum)}x`} {prod >= 0 ? `+ ${prod}` : `− ${Math.abs(prod)}`}
            </div>
            <div className="text-slate-600 dark:text-slate-300">Sum (α + β) = {sum} = −b/a</div>
            <div className="text-slate-600 dark:text-slate-300">Product (αβ) = {prod} = c/a</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LinearPairsLab() {
  const [a2, setA2] = useState(2);
  const [b2, setB2] = useState(4);
  const [c2, setC2] = useState(8);

  // Reference line: 1x + 2y = 4
  const a1 = 1;
  const b1 = 2;
  const c1 = 4;

  const det = a1 * b2 - a2 * b1;
  let stateLabel = "Intersecting Lines (Unique Solution · Consistent)";
  let ratioSummary = "a₁/a₂ ≠ b₁/b₂";
  if (Math.abs(det) < 1e-6) {
    if (Math.abs(a1 * c2 - a2 * c1) < 1e-6) {
      stateLabel = "Coincident Lines (Infinitely Many Solutions · Dependent)";
      ratioSummary = "a₁/a₂ = b₁/b₂ = c₁/c₂";
    } else {
      stateLabel = "Parallel Lines (No Solution · Inconsistent)";
      ratioSummary = "a₁/a₂ = b₁/b₂ ≠ c₁/c₂";
    }
  }

  const lineCoords = (a: number, b: number, c: number) => {
    const x1 = -4;
    const x2 = 4;
    const y1 = (c - a * x1) / b;
    const y2 = (c - a * x2) / b;
    return {
      x1: 180 + x1 * 32,
      y1: 105 - y1 * 22,
      x2: 180 + x2 * 32,
      y2: 105 - y2 * 22,
    };
  };

  const l1 = lineCoords(a1, b1, c1);
  const l2 = lineCoords(a2, b2, c2);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Graphical Consistency Comparator
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Line 1 fixed at x + 2y = 4 · Adjust Line 2 coefficients ({a2}x + {b2}y = {c2})
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setA2(2);
            setB2(4);
            setC2(8);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <svg viewBox="0 0 360 210" className="w-full h-48">
            <line x1="20" y1="105" x2="340" y2="105" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="180" y1="10" x2="180" y2="200" stroke="#cbd5e1" strokeWidth="1" />
            <line x1={l1.x1} y1={l1.y1} x2={l1.x2} y2={l1.y2} stroke="currentColor" className="text-slate-900 dark:text-slate-200" strokeWidth="2.5" />
            <line
              x1={l2.x1}
              y1={l2.y1}
              x2={l2.x2}
              y2={l2.y2}
              stroke="#1d4ed8"
              strokeWidth="2.5"
              strokeDasharray={det === 0 && a1 * c2 === a2 * c1 ? "6 4" : undefined}
            />
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>a₂ (x-coefficient)</span>
              <span className="font-mono text-blue-700 dark:text-blue-300">{a2}</span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              step={1}
              value={a2}
              onChange={(e) => setA2(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>b₂ (y-coefficient)</span>
              <span className="font-mono text-blue-700 dark:text-blue-300">{b2}</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={b2}
              onChange={(e) => setB2(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>c₂ (constant)</span>
              <span className="font-mono text-blue-700 dark:text-blue-300">{c2}</span>
            </div>
            <input
              type="range"
              min={2}
              max={12}
              step={2}
              value={c2}
              onChange={(e) => setC2(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3 space-y-1 text-xs">
            <div className="font-mono font-semibold text-blue-800 dark:text-blue-300">{ratioSummary}</div>
            <div className="text-slate-700 dark:text-slate-300 font-medium">{stateLabel}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuadraticLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-4);
  const [c, setC] = useState(4);

  const D = b * b - 4 * a * c;
  const nature =
    D > 0
      ? "Two Distinct Real Roots (D > 0)"
      : D === 0
      ? "Two Equal Real Roots (D = 0)"
      : "No Real Roots (D < 0)";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Discriminant &amp; Nature of Roots Simulator
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tune a, b, c in ax² + bx + c = 0 to test D = b² − 4ac
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setA(1);
            setB(-4);
            setC(4);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>a (≠ 0)</span>
            <span className="font-mono">{a}</span>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>b</span>
            <span className="font-mono">{b}</span>
          </div>
          <input
            type="range"
            min={-10}
            max={10}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>c</span>
            <span className="font-mono">{c}</span>
          </div>
          <input
            type="range"
            min={-8}
            max={12}
            value={c}
            onChange={(e) => setC(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3.5 flex flex-wrap items-center justify-between gap-3 tabular-nums">
        <div className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
          {a}x² {b >= 0 ? `+ ${b}x` : `− ${Math.abs(b)}x`} {c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`} = 0
        </div>
        <div className="font-mono text-sm">
          D = <span className="font-semibold text-blue-700 dark:text-blue-300">{D}</span>
        </div>
        <div
          className={`text-xs font-semibold ${
            D > 0 ? "text-emerald-700 dark:text-emerald-300" : D === 0 ? "text-blue-700 dark:text-blue-300" : "text-red-700"
          }`}
        >
          {nature}
        </div>
      </div>
    </div>
  );
}

function ArithmeticProgressionLab() {
  const [first, setFirst] = useState(3);
  const [diff, setDiff] = useState(4);
  const [n, setN] = useState(6);

  const terms = Array.from({ length: n }, (_, idx) => first + idx * diff);
  const nth = first + (n - 1) * diff;
  const sum = (n / 2) * (2 * first + (n - 1) * diff);
  const maxAbs = Math.max(...terms.map((t) => Math.abs(t)), 1);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            AP Sequence Growth &amp; Sum Visualizer
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Adjust first term a, common difference d, and term count n
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setFirst(3);
            setDiff(4);
            setN(6);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>First Term (a)</span>
            <span className="font-mono">{first}</span>
          </div>
          <input
            type="range"
            min={1}
            max={15}
            value={first}
            onChange={(e) => setFirst(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Difference (d)</span>
            <span className="font-mono">{diff}</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={diff}
            onChange={(e) => setDiff(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Terms (n)</span>
            <span className="font-mono">{n}</span>
          </div>
          <input
            type="range"
            min={3}
            max={10}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
      </div>

      <div className="flex items-end gap-2 h-28 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 px-4 pt-4 pb-2 tabular-nums">
        {terms.map((val, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
            <span className="text-[11px] font-mono text-slate-700 dark:text-slate-300">{val}</span>
            <div
              className="w-full max-w-[36px] rounded-t bg-blue-700 transition-all"
              style={{ height: `${Math.max(14, (val / maxAbs) * 65)}%` }}
            />
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">a{i + 1}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 tabular-nums">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3 text-xs">
          <span className="text-slate-500 dark:text-slate-400">nth Term (aₙ) = </span>
          <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{nth}</span>
        </div>
        <div className="rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50/60 dark:bg-blue-950/40 p-3 text-xs">
          <span className="text-blue-800 dark:text-blue-300">Sum (Sₙ) = </span>
          <span className="font-mono font-semibold text-blue-900 dark:text-blue-200">{sum}</span>
        </div>
      </div>
    </div>
  );
}

function TrianglesBptLab() {
  const [ratio, setRatio] = useState(0.45);

  // Triangle vertices: A(180, 20), B(50, 185), C(310, 185)
  const Ax = 180;
  const Ay = 20;
  const Bx = 50;
  const By = 185;
  const Cx = 310;
  const Cy = 185;

  const Dx = Ax + ratio * (Bx - Ax);
  const Dy = Ay + ratio * (By - Ay);
  const Ex = Ax + ratio * (Cx - Ax);
  const Ey = Ay + ratio * (Cy - Ay);

  const ad = (ratio * 10).toFixed(1);
  const db = ((1 - ratio) * 10).toFixed(1);
  const ae = (ratio * 12).toFixed(1);
  const ec = ((1 - ratio) * 12).toFixed(1);
  const leftRatio = (Number(ad) / Number(db)).toFixed(2);
  const rightRatio = (Number(ae) / Number(ec)).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Basic Proportionality Theorem (Thales) Sandbox
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Slide DE ∥ BC vertically to see AD/DB = AE/EC remain equal and ΔADE ~ ΔABC
          </p>
        </div>
        <button
          type="button"
          onClick={() => setRatio(0.45)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <svg viewBox="0 0 360 210" className="w-full h-48">
            <polygon
              points={`${Ax},${Ay} ${Dx},${Dy} ${Ex},${Ey}`}
              fill="#dbeafe"
              fillOpacity="0.65"
            />
            <polygon
              points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
              fill="none"
              stroke="currentColor" className="text-slate-900 dark:text-slate-200"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line x1={Dx} y1={Dy} x2={Ex} y2={Ey} stroke="#1d4ed8" strokeWidth="2.5" />
            <circle cx={Dx} cy={Dy} r="4" fill="#1d4ed8" />
            <circle cx={Ex} cy={Ey} r="4" fill="#1d4ed8" />
            <text x={Ax} y={Ay - 6} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-xs font-semibold">
              A
            </text>
            <text x={Bx - 12} y={By + 4} className="fill-slate-900 dark:fill-slate-100 text-xs font-semibold">
              B
            </text>
            <text x={Cx + 6} y={Cy + 4} className="fill-slate-900 dark:fill-slate-100 text-xs font-semibold">
              C
            </text>
            <text x={Dx - 14} y={Dy + 3} className="fill-blue-800 dark:fill-blue-300 text-xs font-semibold">
              D
            </text>
            <text x={Ex + 8} y={Ey + 3} className="fill-blue-800 dark:fill-blue-300 text-xs font-semibold">
              E
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>Scale Position of DE ∥ BC</span>
              <span className="font-mono text-blue-700 dark:text-blue-300">{Math.round(ratio * 100)}% of AB</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={0.8}
              step={0.05}
              value={ratio}
              onChange={(e) => setRatio(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3 space-y-2 text-xs font-mono tabular-nums">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-300">AD / DB = {ad} / {db}</span>
              <span className="font-semibold text-blue-700 dark:text-blue-300">{leftRatio}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-300">AE / EC = {ae} / {ec}</span>
              <span className="font-semibold text-blue-700 dark:text-blue-300">{rightRatio}</span>
            </div>
            <div className="pt-1 border-t border-slate-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-300 font-sans font-medium">
              DE ∥ BC implies AD/DB = AE/EC = {leftRatio}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CoordinateLab() {
  const [x2, setX2] = useState(5);
  const [y2, setY2] = useState(4);
  const x1 = 1;
  const y1 = 1;

  const dist = Math.hypot(x2 - x1, y2 - y1).toFixed(2);
  const mx = ((x1 + x2) / 2).toFixed(1);
  const my = ((y1 + y2) / 2).toFixed(1);

  const toSvg = (x: number, y: number) => ({
    sx: 45 + x * 45,
    sy: 185 - y * 30,
  });

  const p1 = toSvg(x1, y1);
  const p2 = toSvg(x2, y2);
  const pm = toSvg((x1 + x2) / 2, (y1 + y2) / 2);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Distance &amp; Midpoint Plane Explorer
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            A(1, 1) fixed · Move B(x₂, y₂) to inspect √((x₂−x₁)² + (y₂−y₁)²)
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setX2(5);
            setY2(4);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <svg viewBox="0 0 360 210" className="w-full h-48">
            <line x1="35" y1="185" x2="340" y2="185" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="45" y1="15" x2="45" y2="195" stroke="#94a3b8" strokeWidth="1.2" />
            <line
              x1={p1.sx}
              y1={p1.sy}
              x2={p2.sx}
              y2={p1.sy}
              stroke="#94a3b8"
              strokeDasharray="4 3"
              strokeWidth="1.2"
            />
            <line
              x1={p2.sx}
              y1={p1.sy}
              x2={p2.sx}
              y2={p2.sy}
              stroke="#94a3b8"
              strokeDasharray="4 3"
              strokeWidth="1.2"
            />
            <line x1={p1.sx} y1={p1.sy} x2={p2.sx} y2={p2.sy} stroke="#1d4ed8" strokeWidth="2.5" />
            <circle cx={p1.sx} cy={p1.sy} r="4.5" fill="#0f172a" />
            <circle cx={p2.sx} cy={p2.sy} r="4.5" fill="#1d4ed8" />
            <circle cx={pm.sx} cy={pm.sy} r="4" fill="#059669" />
            <text x={p1.sx - 6} y={p1.sy + 14} className="fill-slate-800 text-[10px] font-mono">
              A(1,1)
            </text>
            <text x={p2.sx + 6} y={p2.sy - 6} className="fill-blue-800 dark:fill-blue-300 text-[10px] font-mono">
              B({x2},{y2})
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>x₂ coordinate</span>
              <span className="font-mono text-blue-700 dark:text-blue-300">{x2}</span>
            </div>
            <input
              type="range"
              min={2}
              max={6}
              step={1}
              value={x2}
              onChange={(e) => setX2(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>y₂ coordinate</span>
              <span className="font-mono text-blue-700 dark:text-blue-300">{y2}</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={y2}
              onChange={(e) => setY2(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3 space-y-1 font-mono text-xs tabular-nums">
            <div className="text-slate-800">Distance AB = <strong className="text-blue-700 dark:text-blue-300">{dist} units</strong></div>
            <div className="text-slate-600 dark:text-slate-300">Midpoint M = <strong className="text-emerald-700 dark:text-emerald-300">({mx}, {my})</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrigonometryRatiosLab() {
  const [angle, setAngle] = useState(30);
  const rad = (angle * Math.PI) / 180;
  const sinV = Math.sin(rad);
  const cosV = Math.cos(rad);
  const tanV = Math.tan(rad);

  const bx = 65;
  const by = 175;
  const hyp = 190;
  const cx = bx + hyp * cosV;
  const cy = by - hyp * sinV;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Right-Triangle Ratios &amp; Identity Verifier
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Change θ to inspect sin θ, cos θ, tan θ and verify sin²θ + cos²θ = 1
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {[30, 45, 60].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAngle(preset)}
              className={`px-2.5 py-1 text-xs font-mono rounded-md border transition-colors ${
                angle === preset
                  ? "bg-blue-700 text-white border-blue-700"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:bg-slate-800/75"
              }`}
            >
              {preset}°
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <svg viewBox="0 0 320 200" className="w-full h-44">
            <polygon
              points={`${bx},${by} ${cx},${by} ${cx},${cy}`}
              fill="#eff6ff"
              stroke="currentColor" className="text-slate-900 dark:text-slate-200"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect x={cx - 12} y={by - 12} width="12" height="12" fill="none" stroke="#64748b" />
            <text x={bx + 18} y={by - 8} className="fill-blue-700 text-xs font-mono font-semibold">
              θ = {angle}°
            </text>
            <text x={(bx + cx) / 2} y={by + 16} textAnchor="middle" className="fill-slate-600 text-[11px] font-mono">
              Adjacent (Base)
            </text>
            <text x={cx + 8} y={(by + cy) / 2} className="fill-slate-600 text-[11px] font-mono">
              Opp
            </text>
          </svg>
        </div>
        <div className="lg:col-span-6 space-y-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>Angle θ</span>
              <span className="font-mono text-blue-700 dark:text-blue-300">{angle}°</span>
            </div>
            <input
              type="range"
              min={15}
              max={75}
              step={5}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <div className="grid grid-cols-3 gap-2 font-mono text-xs tabular-nums">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-2.5">
              <div className="text-slate-500 dark:text-slate-400">sin θ</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{sinV.toFixed(3)}</div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-2.5">
              <div className="text-slate-500 dark:text-slate-400">cos θ</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{cosV.toFixed(3)}</div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-2.5">
              <div className="text-slate-500 dark:text-slate-400">tan θ</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{tanV.toFixed(3)}</div>
            </div>
          </div>
          <div className="text-xs font-mono text-emerald-700 dark:text-emerald-300 tabular-nums">
            Identity check: sin²θ + cos²θ = {(sinV * sinV + cosV * cosV).toFixed(4)}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeightDistanceLab() {
  const [dist, setDist] = useState(30);
  const [elev, setElev] = useState(45);
  const height = (dist * Math.tan((elev * Math.PI) / 180)).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Angle of Elevation &amp; Tower Height Calculator
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Visualizing h = d · tan θ for ground-to-tower elevation problems
          </p>
        </div>
        <div className="flex gap-1.5">
          {[30, 45, 60].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setElev(a)}
              className={`px-2.5 py-1 text-xs font-mono rounded-md border ${
                elev === a
                  ? "bg-blue-700 text-white border-blue-700"
                  : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
              }`}
            >
              {a}°
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Distance from Foot (d)</span>
            <span className="font-mono">{dist} m</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={dist}
            onChange={(e) => setDist(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
        <div className="rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50/60 dark:bg-blue-950/40 p-3 flex items-center justify-between tabular-nums">
          <span className="text-xs text-blue-900 dark:text-blue-200 font-medium">Tower Height h = d · tan({elev}°)</span>
          <span className="font-mono text-lg font-semibold text-blue-900 dark:text-blue-200">{height} m</span>
        </div>
      </div>
    </div>
  );
}

function CirclesTangentLab() {
  const [op, setOp] = useState(13);
  const r = 5;
  const pt = Math.sqrt(op * op - r * r).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            External Tangents &amp; Radius Perpendicularity
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Theorem 10.1 &amp; 10.2: ∠OAP = 90° and PA = PB = √(OP² − r²)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOp(13)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:text-slate-100 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <svg viewBox="0 0 360 190" className="w-full h-44">
            <circle cx="110" cy="95" r="52" fill="#eff6ff" stroke="currentColor" className="text-slate-900 dark:text-slate-200" strokeWidth="2" />
            <circle cx="110" cy="95" r="3" fill="#0f172a" />
            <line x1="110" y1="95" x2={110 + op * 14} y2="95" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.5" />
            <line x1="110" y1="95" x2="128" y2="46" stroke="currentColor" className="text-slate-900 dark:text-slate-200" strokeWidth="1.8" />
            <line x1="128" y1="46" x2={110 + op * 14} y2="95" stroke="#1d4ed8" strokeWidth="2.4" />
            <line x1="128" y1="144" x2={110 + op * 14} y2="95" stroke="#1d4ed8" strokeWidth="2.4" />
            <circle cx={110 + op * 14} cy="95" r="4" fill="#1d4ed8" />
            <text x="98" y="99" className="fill-slate-900 dark:fill-slate-100 text-xs font-semibold">O</text>
            <text x="126" y="39" className="fill-slate-900 dark:fill-slate-100 text-xs font-semibold">A</text>
            <text x="126" y="158" className="fill-slate-900 dark:fill-slate-100 text-xs font-semibold">B</text>
            <text x={118 + op * 14} y="99" className="fill-blue-800 dark:fill-blue-300 text-xs font-semibold">P</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3">
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
              <span>Distance OP (Radius r = 5 cm)</span>
              <span className="font-mono text-blue-700 dark:text-blue-300">{op} cm</span>
            </div>
            <input
              type="range"
              min={6}
              max={15}
              step={1}
              value={op}
              onChange={(e) => setOp(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
          </label>
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3 font-mono text-xs space-y-1 tabular-nums">
            <div>PA = PB = √({op}² − 5²) = <strong className="text-blue-700 dark:text-blue-300">{pt} cm</strong></div>
            <div className="text-slate-500 dark:text-slate-400">∠AOB + ∠APB = 180° (Supplementary)</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectorAreaLab() {
  const [theta, setTheta] = useState(60);
  const [r, setR] = useState(7);
  const sectorArea = ((theta / 360) * (22 / 7) * r * r).toFixed(2);
  const arcLength = ((theta / 360) * 2 * (22 / 7) * r).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Sector Area &amp; Arc Length Explorer (π ≈ 22/7)
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Vary central angle θ and radius r to calculate minor sector area and arc length
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Central Angle θ</span>
            <span className="font-mono">{theta}°</span>
          </div>
          <input
            type="range"
            min={30}
            max={180}
            step={15}
            value={theta}
            onChange={(e) => setTheta(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Radius r</span>
            <span className="font-mono">{r} cm</span>
          </div>
          <input
            type="range"
            min={7}
            max={21}
            step={7}
            value={r}
            onChange={(e) => setR(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3 font-mono text-xs tabular-nums">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <span className="text-slate-500 dark:text-slate-400">Sector Area: </span>
          <strong className="text-slate-900 dark:text-slate-100">{sectorArea} cm²</strong>
        </div>
        <div className="rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50/60 dark:bg-blue-950/40 p-3">
          <span className="text-blue-800 dark:text-blue-300">Arc Length: </span>
          <strong className="text-blue-900 dark:text-blue-200">{arcLength} cm</strong>
        </div>
      </div>
    </div>
  );
}

function SolidsLab() {
  const [r, setR] = useState(3);
  const [h, setH] = useState(4);
  const l = Math.sqrt(r * r + h * h);
  // Cone mounted on hemisphere (classic CBSE toy problem)
  const totalCsa = (Math.PI * r * l + 2 * Math.PI * r * r).toFixed(2);
  const totalVol = ((1 / 3) * Math.PI * r * r * h + (2 / 3) * Math.PI * r * r * r).toFixed(2);

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Combined Solid Toy Model (Cone + Hemisphere)
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Avoid the classic board trap: add exposed CSA only (πrl + 2πr²), never hidden circular bases
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Common Radius (r)</span>
            <span className="font-mono">{r} cm</span>
          </div>
          <input
            type="range"
            min={2}
            max={7}
            value={r}
            onChange={(e) => setR(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Cone Height (h)</span>
            <span className="font-mono">{h} cm</span>
          </div>
          <input
            type="range"
            min={3}
            max={12}
            value={h}
            onChange={(e) => setH(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
      </div>
      <div className="grid grid-cols-3 gap-3 font-mono text-xs tabular-nums">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <div className="text-slate-500 dark:text-slate-400">Slant Height l</div>
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{l.toFixed(2)} cm</div>
        </div>
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <div className="text-slate-500 dark:text-slate-400">Total TSA</div>
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{totalCsa} cm²</div>
        </div>
        <div className="rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50/60 dark:bg-blue-950/40 p-3">
          <div className="text-blue-800 dark:text-blue-300">Total Volume</div>
          <div className="text-sm font-semibold text-blue-900 dark:text-blue-200 mt-0.5">{totalVol} cm³</div>
        </div>
      </div>
    </div>
  );
}

function StatisticsLab() {
  const [mean, setMean] = useState(50);
  const [median, setMedian] = useState(52);
  const empiricalMode = (3 * median - 2 * mean).toFixed(1);

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Empirical Relationship Explorer (3 Median = Mode + 2 Mean)
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Guaranteed 1-mark MCQ formula: adjust Mean and Median to compute empirical Mode
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Mean (x̄)</span>
            <span className="font-mono">{mean}</span>
          </div>
          <input
            type="range"
            min={20}
            max={80}
            value={mean}
            onChange={(e) => setMean(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
            <span>Median</span>
            <span className="font-mono">{median}</span>
          </div>
          <input
            type="range"
            min={20}
            max={80}
            value={median}
            onChange={(e) => setMedian(Number(e.target.value))}
            className="w-full accent-blue-700"
          />
        </label>
      </div>
      <div className="rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50/60 dark:bg-blue-950/40 p-3 flex items-center justify-between tabular-nums">
        <span className="text-xs font-medium text-blue-900 dark:text-blue-200">Mode = 3(Median) − 2(Mean)</span>
        <span className="font-mono text-lg font-semibold text-blue-900 dark:text-blue-200">{empiricalMode}</span>
      </div>
    </div>
  );
}

function ProbabilityLab() {
  const [targetSum, setTargetSum] = useState(7);
  let favorable = 0;
  for (let d1 = 1; d1 <= 6; d1++) {
    for (let d2 = 1; d2 <= 6; d2++) {
      if (d1 + d2 === targetSum) favorable++;
    }
  }
  const g = gcd(favorable, 36);

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Two-Dice Sample Space Explorer (Total = 36 Outcomes)
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Select target sum to inspect favorable outcomes and P(E) + P(Ē) = 1
        </p>
      </div>
      <label className="block space-y-1">
        <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
          <span>Target Sum of Two Dice</span>
          <span className="font-mono text-blue-700 dark:text-blue-300">{targetSum}</span>
        </div>
        <input
          type="range"
          min={2}
          max={12}
          value={targetSum}
          onChange={(e) => setTargetSum(Number(e.target.value))}
          className="w-full accent-blue-700"
        />
      </label>
      <div className="grid grid-cols-3 gap-3 font-mono text-xs tabular-nums">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <div className="text-slate-500 dark:text-slate-400">Favorable</div>
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{favorable} / 36</div>
        </div>
        <div className="rounded-lg border border-blue-200 dark:border-blue-800/70 bg-blue-50/60 dark:bg-blue-950/40 p-3">
          <div className="text-blue-800 dark:text-blue-300">P(Sum = {targetSum})</div>
          <div className="text-sm font-semibold text-blue-900 dark:text-blue-200 mt-0.5">
            {favorable / g}/{36 / g}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/75 p-3">
          <div className="text-slate-500 dark:text-slate-400">P(Not {targetSum})</div>
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            {(36 - favorable) / g}/{36 / g}
          </div>
        </div>
      </div>
    </div>
  );
}
