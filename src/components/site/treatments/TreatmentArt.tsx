import type { ReactNode } from "react";
import { moreDrawings } from "./moreDrawings";

/* Drawings made for the treatment pages, in the logo's navy and red. They fill the width of their parent. */

const navy = "#29317C";
const red = "#D7141C";
const mist = "#E9EBF7";
const haze = "#C5CAE8";

export type TreatmentArtName = keyof typeof drawings;

export default function TreatmentArt({ name, className = "" }: { name: TreatmentArtName; className?: string }) {
  const { viewBox, label, content } = drawings[name];
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className={`block h-auto w-full ${className}`}>
      {content}
    </svg>
  );
}

type Drawing = { viewBox: string; label: string; content: ReactNode };

/* A point on a circle. Rounded so that the server and the browser draw exactly the same. */
function point(cx: number, cy: number, r: number, degrees: number) {
  const angle = (degrees * Math.PI) / 180;
  return `${(cx + r * Math.cos(angle)).toFixed(1)} ${(cy + r * Math.sin(angle)).toFixed(1)}`;
}

/* Fine lines of the iris, slightly uneven so they look natural. */
const irisLines = Array.from({ length: 96 }, (_, i) => {
  const angle = i * 3.75;
  return `M${point(280, 270, 84 + ((i * 7) % 5) * 4, angle)}L${point(280, 270, 178 - ((i * 11) % 7) * 5, angle + 1.5)}`;
}).join("");

/* The laser works in a spiral of tiny spots. */
const spiral = Array.from({ length: 181 }, (_, i) => `${i ? "L" : "M"}${point(280, 270, 128 - i * 0.66, i * 10)}`).join("");

/* Side view of the cornea. One drawing, used for each stage of the treatment. */
function Cornea({ stage }: { stage: "laser" | "remove" | "reshaped" }) {
  const front = stage === "reshaped" ? "M40 210Q200 38 360 210" : "M40 210Q200 10 360 210";
  const lenticule = "M132 148Q200 96 268 148Q200 128 132 148Z";
  return (
    <>
      <path d="M118 262Q200 214 282 262Q200 296 118 262Z" fill="#fff" stroke={haze} strokeWidth="3" />
      <path d="M66 226Q110 220 158 232M334 226Q290 220 242 232" fill="none" stroke={navy} strokeWidth="9" strokeLinecap="round" />
      <path d={`${front}L338 214Q200 90 62 214Z`} fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
      {stage === "laser" && (
        <>
          <path d="M176 0 146 141M224 0 254 141" stroke={red} strokeWidth="1.5" opacity=".5" />
          <path d="M176 0h48l30 141Q200 96 146 141Z" fill={red} opacity=".1" />
          <path d={lenticule} fill={red} fillOpacity=".25" stroke={red} strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" />
        </>
      )}
      {stage === "remove" && (
        <>
          <path d={lenticule} fill="#fff" stroke={navy} strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M268 148L291 141" stroke={red} strokeWidth="5" strokeLinecap="round" />
          <path d={lenticule} transform="translate(112 -72) rotate(-24 200 136)" fill={red} fillOpacity=".85" stroke={red} strokeWidth="2" strokeLinejoin="round" />
          <path d="M296 128Q302 112 304 100M297 106l7-8 6 9" fill="none" stroke={navy} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {stage === "reshaped" && <path d="M40 210Q200 10 360 210" fill="none" stroke={red} strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />}
    </>
  );
}

/* Two eyes below the things they look at: a far view on the left and a phone on the right. */
function EyePair({ active }: { active: "distance" | "near" | "both" }) {
  const far = active !== "near";
  const near = active !== "distance";
  return (
    <>
      <path d="M66 210 34 112h132l-32 98z" fill={red} opacity={far ? 0.14 : 0} />
      <path d="M266 210l-32-98h132l-32 98z" fill={red} opacity={near ? 0.14 : 0} />
      {active === "both" && <path d="M134 210 234 112M266 210 166 112" stroke={red} strokeWidth="2.5" strokeDasharray="1 8" strokeLinecap="round" />}
      <g opacity={far ? 1 : 0.3}>
        <rect x="34" y="14" width="132" height="98" rx="14" fill={mist} stroke={navy} strokeWidth="3" />
        <circle cx="140" cy="40" r="10" fill={red} />
        <path d="M37 98 78 44l26 34 18-20 41 40v0q0 12-12 12H49q-12 0-12-12z" fill={navy} />
        <path d="M78 44 66 60l8 5 6-6 8 5 3-4z" fill="#fff" />
      </g>
      <g opacity={near ? 1 : 0.3}>
        <rect x="268" y="8" width="64" height="104" rx="12" fill="#fff" stroke={navy} strokeWidth="4" />
        <path d="M280 32h40M280 46h30M280 60h40M280 74h24" stroke={navy} strokeWidth="5" strokeLinecap="round" />
        <circle cx="300" cy="96" r="6" fill={red} />
      </g>
      {[
        { x: 100, on: far },
        { x: 300, on: near },
      ].map((eye) => (
        <g key={eye.x} opacity={eye.on ? 1 : 0.35}>
          <path d={`M${eye.x - 74} 232q74-66 148 0q-74 66-148 0z`} fill="#fff" stroke={navy} strokeWidth="4" strokeLinejoin="round" />
          <circle cx={eye.x} cy="232" r="29" fill={eye.on ? red : haze} />
          <circle cx={eye.x} cy="232" r="13" fill="#0d1030" />
          <circle cx={eye.x - 9} cy="222" r="5" fill="#fff" />
        </g>
      ))}
    </>
  );
}

const drawings = {
  /* For the dark area at the top of the page. */
  ...moreDrawings,
  eyeFront: {
    viewBox: "0 0 560 540",
    label: "Drawing of an eye from the front, with a spiral laser pattern and one small opening near the top",
    content: (
      <>
        <circle cx="280" cy="270" r="248" fill="none" stroke="#fff" strokeOpacity=".14" />
        <circle cx="280" cy="270" r="248" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="10" strokeDasharray="1.5 41.8" />
        <circle cx="280" cy="270" r="214" fill="#fff" fillOpacity=".05" />
        <circle cx="280" cy="270" r="186" fill="#6E79C9" fillOpacity=".35" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" />
        <path d={irisLines} stroke="#D5DAF6" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
        <circle cx="280" cy="270" r="74" fill="#0d1030" />
        <path d={spiral} fill="none" stroke="#FF5A60" strokeWidth="3.5" strokeLinecap="round" strokeDasharray=".1 7.5" />
        <path d={`M${point(280, 270, 142, -72)}A142 142 0 0 0 ${point(280, 270, 142, -92)}`} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <circle cx="232" cy="222" r="13" fill="#fff" fillOpacity=".85" />
      </>
    ),
  },
  corneaLabelled: {
    viewBox: "0 0 480 390",
    label: "Side view of the cornea. Labels show the laser, the lenticule inside the cornea, the small opening, the cornea and the natural lens",
    content: (
      <>
        <g transform="translate(40 40)">
          <Cornea stage="laser" />
          <path d="M268 148L291 141" stroke={navy} strokeWidth="5" strokeLinecap="round" />
        </g>
        <path d="M82 57H226M112 118H140L206 172M392 128 332 178M58 282 104 244M240 352V304" fill="none" stroke={navy} strokeWidth="1.5" />
        <g fill={navy} fontSize="22" fontWeight="700">
          <text x="14" y="64">Laser</text>
          <text x="2" y="125">Lenticule</text>
          <text x="478" y="118" textAnchor="end">Small opening</text>
          <text x="10" y="306">Cornea</text>
          <text x="240" y="376" textAnchor="middle">Natural lens</text>
        </g>
      </>
    ),
  },
  corneaLaser: { viewBox: "0 0 400 290", label: "A laser beam shapes a thin lenticule inside the cornea", content: <Cornea stage="laser" /> },
  corneaRemove: { viewBox: "0 0 400 290", label: "The lenticule comes out through a small opening at the side", content: <Cornea stage="remove" /> },
  corneaReshaped: { viewBox: "0 0 400 290", label: "The cornea is flatter in the centre than before", content: <Cornea stage="reshaped" /> },
  /* Drawn to scale: a cornea about 12 mm wide, a 2.5 mm opening and a 20 mm flap edge. */
  openingCompare: {
    viewBox: "0 0 560 335",
    label: "Two corneas from the front. SMILE Pro has one short opening near the top. LASIK has a long cut around most of a circle",
    content: (
      <>
        {[
          { x: 145, name: "SMILE Pro", size: "about 2 to 3 mm", cut: `M${point(145, 135, 69, -109)}A69 69 0 0 1 ${point(145, 135, 69, -71)}` },
          { x: 415, name: "LASIK", size: "about 20 mm", cut: `M${point(415, 135, 78, -45)}A78 78 0 1 1 ${point(415, 135, 78, -135)}` },
        ].map((eye) => (
          <g key={eye.name}>
            <circle cx={eye.x} cy="135" r="110" fill="#fff" stroke={navy} strokeWidth="3" />
            <circle cx={eye.x} cy="135" r="94" fill={haze} fillOpacity=".55" />
            <circle cx={eye.x} cy="135" r="34" fill={navy} />
            <circle cx={eye.x - 12} cy="122" r="7" fill="#fff" />
            <path d={eye.cut} fill="none" stroke={red} strokeWidth="7" strokeLinecap="round" />
            <text x={eye.x} y="286" textAnchor="middle" fontSize="29" fontWeight="700" fill={navy}>{eye.name}</text>
            <text x={eye.x} y="319" textAnchor="middle" fontSize="25" fill="#475569">{eye.size}</text>
          </g>
        ))}
      </>
    ),
  },
  sport: {
    viewBox: "0 0 400 260",
    label: "Drawing of a cricket bat, ball and stumps",
    content: (
      <>
        <rect width="400" height="260" fill={mist} />
        <path d="M0 206h400v54H0z" fill={haze} />
        <path d="M268 88v122M292 88v122M316 88v122" stroke={navy} strokeWidth="9" strokeLinecap="round" />
        <path d="M264 80h26M294 80h26" stroke={red} strokeWidth="7" strokeLinecap="round" />
        <g transform="rotate(38 130 130)">
          <rect x="123" y="8" width="14" height="66" rx="7" fill={red} />
          <path d="M112 78q0-12 12-12h12q12 0 12 12v124q0 14-18 14t-18-14z" fill="#fff" stroke={navy} strokeWidth="4" />
          <path d="M130 84v116" stroke={haze} strokeWidth="4" />
        </g>
        <circle cx="206" cy="184" r="22" fill={red} />
        <path d="M194 167q14 17 0 35M203 163q14 21 0 42" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="4 3" />
      </>
    ),
  },
  glasses: {
    viewBox: "0 0 400 260",
    label: "Drawing of glasses left on a table beside a cup and a book",
    content: (
      <>
        <rect width="400" height="260" fill={mist} />
        <path d="M0 196h400v64H0z" fill={haze} />
        <path d="M58 176h120v20H58z" fill={navy} />
        <path d="M66 156h104v20H66z" fill="#fff" stroke={navy} strokeWidth="4" />
        <path d="M284 116h66v54q0 26-26 26h-14q-26 0-26-26z" fill={red} />
        <path d="M350 130h10q14 0 14 17t-14 17h-10M302 98q-8-12 0-22t0-22M328 98q-8-12 0-22t0-22" fill="none" stroke={red} strokeWidth="6" strokeLinecap="round" />
        <g fill="#fff" fillOpacity=".65" stroke={navy} strokeWidth="7" strokeLinecap="round">
          <rect x="112" y="196" width="66" height="44" rx="18" />
          <rect x="202" y="196" width="66" height="44" rx="18" />
          <path d="M178 212q12-10 24 0M112 208l-22-10M268 208l22-10" fill="none" />
        </g>
      </>
    ),
  },
  travel: {
    viewBox: "0 0 400 260",
    label: "Drawing of a road leading to snowy mountains",
    content: (
      <>
        <rect width="400" height="260" fill={mist} />
        <circle cx="306" cy="66" r="28" fill={red} />
        <path d="M-20 190 90 62l72 86 66-104 104 122 40-36 60 60v70H-20z" fill={navy} />
        <path d="M90 62 62 95l16 8 14-12 14 14 12-9zM228 44l-29 46 18 8 14-14 16 14 20-8z" fill="#fff" />
        <path d="M0 180q200-34 400 0v80H0z" fill={haze} />
        <path d="M192 172h16l84 88H108z" fill="#fff" />
        <path d="M200 180v12M200 204v16M200 234v22" stroke={navy} strokeWidth="4" />
      </>
    ),
  },
  /* The view used in the short-sighted / in focus slider. */
  view: {
    viewBox: "0 0 640 480",
    label: "Drawing of a street with a mosque, trees, mountains and a road sign",
    content: (
      <>
        <rect width="640" height="480" fill="#DDE6F7" />
        <circle cx="520" cy="110" r="36" fill="#F7B955" />
        <path d="M0 270 120 130l90 100 110-140 130 160 80-70 110 100v110H0z" fill="#8E9BD0" />
        <path d="m120 130-32 37 18 8 14-12 16 14 17-11zM320 90l-35 44 20 8 16-14 18 16 18-12z" fill="#fff" />
        <g fill="#fff" stroke={navy} strokeWidth="3" strokeLinejoin="round">
          <path d="M108 340V206l12-26 12 26v134zM328 340V206l12-26 12 26v134z" />
          <path d="M132 340v-80h196v80z" />
          <path d="M176 260q-14-58 54-82 68 24 54 82z" fill="#3E9C8F" />
          <path d="M230 178v-20M102 226h36M322 226h36" />
          <path d="M210 340v-34q0-16 20-26 20 10 20 26v34zM152 340v-26q0-10 13-17 13 7 13 17v26zM282 340v-26q0-10 13-17 13 7 13 17v26z" fill={navy} />
        </g>
        <path d="M0 336h640v144H0z" fill="#9CC59A" />
        <path d="M400 336h34L640 452v28H230z" fill="#59607F" />
        <path d="m415 346-10 26M399 388l-14 34M378 440l-15 38" stroke="#fff" strokeWidth="6" />
        <g>
          <path d="M58 392v-60M598 372v-70" stroke="#7A5638" strokeWidth="12" />
          <circle cx="58" cy="298" r="46" fill="#3F8F5B" />
          <circle cx="598" cy="268" r="44" fill="#3F8F5B" />
          <circle cx="42" cy="286" r="12" fill="#66B07F" />
          <circle cx="584" cy="254" r="12" fill="#66B07F" />
        </g>
        <path d="M462 392V292M532 392V292" stroke="#475569" strokeWidth="8" />
        <rect x="426" y="206" width="142" height="92" rx="8" fill="#17653B" stroke="#fff" strokeWidth="4" />
        <g fill="#fff" fontSize="21" fontWeight="700">
          <text x="440" y="243">City Centre</text>
          <text x="440" y="279">Airport</text>
        </g>
        <path d="M530 272h20m-8-8 8 8-8 8" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  /* PRESBYOND: for the dark area at the top of the page. */
  blendedView: {
    viewBox: "0 0 560 430",
    label: "Two overlapping circles. The left one shows mountains for distance, the right one shows a phone for near, and the shared part is the blend zone",
    content: (
      <>
        <circle cx="190" cy="190" r="168" fill="#6E79C9" fillOpacity=".3" />
        <circle cx="370" cy="190" r="168" fill="#6E79C9" fillOpacity=".3" />
        <path d="M280 48.1A168 168 0 0 1 280 331.9A168 168 0 0 1 280 48.1Z" fill="#FF5A60" fillOpacity=".38" />
        <circle cx="190" cy="190" r="168" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="3" />
        <circle cx="370" cy="190" r="168" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="3" />
        <circle cx="160" cy="118" r="17" fill="#FFB3B5" />
        <path d="M46 246 104 152l36 50 24-32 36 76z" fill="#fff" fillOpacity=".92" strokeLinejoin="round" />
        <path d="M58 264h130" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" />
        <rect x="236" y="148" width="88" height="62" rx="7" fill="none" stroke="#fff" strokeWidth="6" />
        <path d="M222 228h116M252 170h56M252 188h36" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <rect x="396" y="120" width="82" height="140" rx="15" fill="#fff" fillOpacity=".95" />
        <path d="M412 150h50M412 169h36M412 188h50M412 207h28" stroke={navy} strokeWidth="6" strokeLinecap="round" />
        <circle cx="437" cy="238" r="8" fill={red} />
        <g fill="#fff" fontSize="25" fontWeight="700" textAnchor="middle">
          <text x="110" y="408">Distance</text>
          <text x="280" y="408" fill="#FFB3B5">Blend zone</text>
          <text x="450" y="408">Near</text>
        </g>
      </>
    ),
  },
  nearFocus: {
    viewBox: "0 0 600 330",
    label: "Side view of an eye reading a book. The light from the book would meet behind the retina, so the text looks blurred",
    content: (
      <>
        <path d="M118 165 288 105 546 165 288 225Z" fill={red} opacity=".12" />
        <path d="M118 165 288 105 546 165M118 165 288 225 546 165" fill="none" stroke={red} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="372" cy="165" r="118" fill={haze} fillOpacity=".35" stroke={navy} strokeWidth="4" />
        <path d="M274 100Q222 165 274 230" fill={haze} fillOpacity=".6" stroke={navy} strokeWidth="4" strokeLinecap="round" />
        <path d="M414 55A118 118 0 0 1 414 275" fill="none" stroke={red} strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="299" cy="165" rx="20" ry="58" fill="#fff" stroke={navy} strokeWidth="4" />
        <circle cx="546" cy="165" r="9" fill={red} />
        <g fill="#fff" stroke={navy} strokeWidth="4" strokeLinejoin="round">
          <path d="M66 112Q42 98 14 108v110q28-10 52 4z" />
          <path d="M66 112q24-14 52-4v110q-28-10-52 4z" />
        </g>
        <path d="M26 130q14-4 28 2M26 150q14-4 28 2M26 170q14-4 28 2M78 132q14-6 28-2M78 152q14-6 28-2M78 172q14-6 28-2" fill="none" stroke={haze} strokeWidth="4" strokeLinecap="round" />
        <path d="M299 228V288M452 256 470 288M546 150V84" stroke={navy} strokeWidth="1.5" />
        <g fill={navy} fontSize="22" fontWeight="700" textAnchor="middle">
          <text x="66" y="258">Book</text>
          <text x="290" y="312">Stiff lens</text>
          <text x="476" y="312">Retina</text>
          <text x="540" y="50">Focus</text>
          <text x="540" y="75">point</text>
        </g>
      </>
    ),
  },
  focusRanges: {
    viewBox: "0 0 560 400",
    label: "The near eye covers near to middle distances, the distance eye covers middle to far distances, and the two overlap in the blend zone",
    content: (
      <>
        <rect x="205" y="96" width="150" height="226" rx="16" fill={red} fillOpacity=".12" />
        <g fill="none" stroke={navy} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="66" y="14" width="38" height="64" rx="8" />
          <path d="M77 30h16M77 42h16M77 54h9" />
          <path d="M243 20h74v44h-74zM230 78h100" />
          <path d="M420 78l34-52 22 30 14-18 28 40z" />
        </g>
        <rect x="20" y="122" width="335" height="58" rx="29" fill={navy} />
        <rect x="205" y="206" width="335" height="58" rx="29" fill={red} />
        <g fontSize="24" fontWeight="700" textAnchor="middle">
          <text x="187" y="159" fill="#fff">Near eye</text>
          <text x="372" y="243" fill="#fff">Distance eye</text>
          <text x="280" y="304" fill={red}>Blend zone</text>
          <g fill={navy}>
            <text x="85" y="384">Phone</text>
            <text x="280" y="384">Computer</text>
            <text x="470" y="384">Road</text>
          </g>
        </g>
        <path d="M24 344h512M36 334l-12 10 12 10M524 334l12 10-12 10" fill="none" stroke={navy} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  distanceEye: { viewBox: "0 0 400 290", label: "Two eyes. The first eye is highlighted and looks at mountains far away", content: <EyePair active="distance" /> },
  nearEye: { viewBox: "0 0 400 290", label: "Two eyes. The second eye is highlighted and looks at a phone up close", content: <EyePair active="near" /> },
  bothEyes: { viewBox: "0 0 400 290", label: "Two eyes working together, looking at the mountains and at the phone", content: <EyePair active="both" /> },
  reading: {
    viewBox: "0 0 400 260",
    label: "Drawing of an open book and a phone with a message on a table",
    content: (
      <>
        <rect width="400" height="260" fill={mist} />
        <path d="M0 200h400v60H0z" fill={haze} />
        <g fill="#fff" stroke={navy} strokeWidth="5" strokeLinejoin="round">
          <path d="M142 84Q94 56 36 74v132q58-16 106 10z" />
          <path d="M142 84q48-28 106-10v132q-58-16-106 10z" />
        </g>
        <path d="M56 100q36-8 66 6M56 124q36-8 66 6M56 148q36-8 66 6M56 172q36-8 66 6M162 106q30-14 66-6M162 130q30-14 66-6M162 154q30-14 66-6" fill="none" stroke={haze} strokeWidth="6" strokeLinecap="round" />
        <path d="M206 68v52l12-10 12 12V70z" fill={red} />
        <rect x="286" y="72" width="78" height="142" rx="14" fill={navy} />
        <rect x="294" y="86" width="62" height="108" rx="5" fill="#fff" />
        <path d="M301 98h40v20h-40z" fill={haze} />
        <path d="M311 128h38v20h-38z" fill={red} />
        <path d="M301 158h32v20h-32z" fill={haze} />
      </>
    ),
  },
  computer: {
    viewBox: "0 0 400 260",
    label: "Drawing of a laptop on a desk beside a plant",
    content: (
      <>
        <rect width="400" height="260" fill={mist} />
        <path d="M0 206h400v54H0z" fill={haze} />
        <rect x="92" y="54" width="206" height="140" rx="12" fill={navy} />
        <rect x="104" y="66" width="182" height="116" rx="4" fill="#fff" />
        <path d="M66 194h258l-14 22H80z" fill="#fff" stroke={navy} strokeWidth="4" strokeLinejoin="round" />
        <path d="M118 84h70M118 102h54M118 120h70M118 138h42" stroke={haze} strokeWidth="7" strokeLinecap="round" />
        <rect x="206" y="80" width="66" height="48" rx="5" fill={red} />
        <path d="M206 146h66M206 162h44" stroke={navy} strokeWidth="6" strokeLinecap="round" />
        <path d="M352 170q-4-44-26-58M352 170q0-52 18-76M352 170q4-30 32-40" fill="none" stroke="#3F8F5B" strokeWidth="9" strokeLinecap="round" />
        <path d="M332 168h42l-6 44h-30z" fill={red} />
      </>
    ),
  },
} satisfies Record<string, Drawing>;
