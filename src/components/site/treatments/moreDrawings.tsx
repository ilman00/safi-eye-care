import type { ReactNode } from "react";

/* Drawings for the other 14 treatment pages. TreatmentArt.tsx adds them to its own list.
   Most of them reuse a few base drawings: the eye from the side, the eye from the front, the retina and the cornea. */

const navy = "#29317C";
const red = "#D7141C";
const mist = "#E9EBF7";
const haze = "#C5CAE8";
const pink = "#FFB3B5";
const violet = "#6D4FD1";
const night = "#0d1030";

type Drawing = { viewBox: string; label: string; content: ReactNode };

/* A point on a circle. Rounded so that the server and the browser draw exactly the same. */
function point(cx: number, cy: number, r: number, degrees: number) {
  const angle = (degrees * Math.PI) / 180;
  return `${(cx + r * Math.cos(angle)).toFixed(1)} ${(cy + r * Math.sin(angle)).toFixed(1)}`;
}

const range = (count: number) => Array.from({ length: count }, (_, i) => i);

/* Names with thin lines pointing to parts of a drawing. */
function Labels({ lines, items }: { lines: string; items: [x: number, y: number, text: string, anchor?: "middle" | "end"][] }) {
  return (
    <>
      <path d={lines} fill="none" stroke={navy} strokeWidth="1.5" />
      <g fill={navy} fontSize="22" fontWeight="700">
        {items.map(([x, y, text, anchor]) => (
          <text key={text} x={x} y={y} textAnchor={anchor}>
            {text}
          </text>
        ))}
      </g>
    </>
  );
}

/* ---------- Base drawing: the eye from the side. The front of the eye is on the left. ---------- */

type Lens = "clear" | "cloudy" | "implant" | "rings" | "none";

function SideEye({ dark, lens = "clear", detached, children }: { dark?: boolean; lens?: Lens; detached?: boolean; children?: ReactNode }) {
  const line = dark ? "#fff" : navy;
  const retina = dark ? pink : red;
  return (
    <>
      <path d="M438 226l58 22v34l-72-14z" fill={dark ? "#6E79C9" : haze} stroke={line} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="300" cy="200" r="150" fill={dark ? "#3A4391" : "#F1F2FB"} stroke={line} strokeWidth="4" />
      <path d="M173 120Q92 200 173 280" fill={dark ? "#6E79C9" : haze} fillOpacity=".55" stroke={line} strokeWidth="4" strokeLinecap="round" />
      <path d="M180 124 196 164M180 276 196 236" stroke={dark ? pink : navy} strokeWidth="11" strokeLinecap="round" />
      {detached ? (
        <path d={`M${point(300, 200, 139, -62)}Q396 128 372 186T${point(300, 200, 139, 34)}Q398 316 ${point(300, 200, 139, 64)}`} fill="none" stroke={retina} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d={`M${point(300, 200, 139, -64)}A139 139 0 0 1 ${point(300, 200, 139, 64)}`} fill="none" stroke={retina} strokeWidth="8" strokeLinecap="round" />
      )}
      {(lens === "clear" || lens === "cloudy") && (
        <ellipse cx="228" cy="200" rx="25" ry="54" fill={lens === "cloudy" ? "#D9C9A3" : "#fff"} fillOpacity={lens === "clear" && dark ? 0.25 : 1} stroke={line} strokeWidth="4" />
      )}
      {lens === "cloudy" && <path d="M222 168q14 10 2 22t6 24-6 20M238 176q-8 14 0 26t-4 24" fill="none" stroke="#A48B52" strokeWidth="5" strokeLinecap="round" />}
      {(lens === "implant" || lens === "rings") && (
        <>
          <ellipse cx="228" cy="200" rx="25" ry="54" fill="none" stroke={line} strokeWidth="2.5" strokeDasharray="5 5" />
          <path d="M228 166q-12-6-4-17M228 234q12 6 4 17" fill="none" stroke={retina} strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="228" cy="200" rx="10" ry="35" fill={dark ? pink : red} />
          {lens === "rings" && <path d="M219 185h18M218 193h20M218 207h20M219 215h18" stroke="#fff" strokeWidth="2.5" />}
        </>
      )}
      {children}
    </>
  );
}

const sideBox = "80 34 440 332";

/* ---------- Base drawing: the eye from the front, for the dark area at the top of a page. ---------- */

const irisLines = range(96)
  .map((i) => `M${point(280, 270, 84 + ((i * 7) % 5) * 4, i * 3.75)}L${point(280, 270, 178 - ((i * 11) % 7) * 5, i * 3.75 + 1.5)}`)
  .join("");

function FrontEye({ children }: { children: ReactNode }) {
  return (
    <>
      <circle cx="280" cy="270" r="248" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="10" strokeDasharray="1.5 41.8" />
      <circle cx="280" cy="270" r="214" fill="#fff" fillOpacity=".05" />
      <circle cx="280" cy="270" r="186" fill="#6E79C9" fillOpacity=".35" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" />
      <path d={irisLines} stroke="#D5DAF6" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
      <circle cx="280" cy="270" r="74" fill={night} />
      <circle cx="232" cy="222" r="13" fill="#fff" fillOpacity=".85" />
      {children}
    </>
  );
}

/* ---------- Base drawing: the retina, as the doctor sees it through the pupil. ---------- */

function Retina({ children }: { children?: ReactNode }) {
  return (
    <>
      <circle cx="200" cy="145" r="132" fill="#F8D3CC" stroke={navy} strokeWidth="4" />
      <circle cx="158" cy="148" r="27" fill="#EFB0A6" />
      <circle cx="158" cy="148" r="7" fill="#D98C82" />
      <g fill="none" stroke="#B4232A" strokeLinecap="round">
        <path d="M262 142Q240 70 160 66T92 84M262 148Q240 224 160 226T90 206" strokeWidth="5" />
        <path d="M262 142Q276 84 300 66M262 148Q280 204 302 220M206 78Q190 50 160 34M210 214Q196 244 168 258M150 66Q126 86 104 122M150 226Q124 208 102 176" strokeWidth="3" />
      </g>
      <circle cx="264" cy="145" r="22" fill="#FFF3DC" stroke="#E5A98F" strokeWidth="3" />
      {children}
    </>
  );
}

const damage = (
  <>
    <g fill="#8E0F16">
      <circle cx="120" cy="104" r="8" />
      <circle cx="190" cy="104" r="6" />
      <circle cx="126" cy="190" r="9" />
      <circle cx="206" cy="184" r="6" />
      <circle cx="222" cy="112" r="5" />
      <circle cx="96" cy="150" r="5" />
      <circle cx="176" cy="200" r="5" />
    </g>
    <path d="M138 122h.1M150 114h.1M178 122h.1M190 172h.1M140 178h.1M110 128h.1" stroke="#FFF3B8" strokeWidth="11" strokeLinecap="round" />
  </>
);

/* Laser spots around the outside of the retina, away from the centre. */
const outerSpots = [98, 114]
  .flatMap((r, ring) => range(30).map((i) => `M${point(200, 145, r, i * 12 + ring * 6)}h.1`))
  .join("");
const spotGrid = (x: number, y: number, size: number, gap: number) =>
  range(size * size)
    .map((i) => `M${x + (i % size) * gap} ${y + Math.floor(i / size) * gap}h.1`)
    .join("");

/* ---------- Base drawing: the cornea from the side, with the front of the eye at the top. ---------- */

function CorneaBase({ cone, children }: { cone?: boolean; children?: ReactNode }) {
  return (
    <>
      <path d="M118 262Q200 214 282 262Q200 296 118 262Z" fill="#fff" stroke={haze} strokeWidth="3" />
      <path d="M66 226Q110 220 158 232M334 226Q290 220 242 232" fill="none" stroke={navy} strokeWidth="9" strokeLinecap="round" />
      <path
        d={cone ? "M40 210C130 170 172 62 212 62S290 170 360 210L338 214C286 186 246 88 212 88S140 186 62 214Z" : "M40 210Q200 10 360 210L338 214Q200 90 62 214Z"}
        fill={haze}
        stroke={navy}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {children}
    </>
  );
}

const flap = "M140 124Q200 96 260 124L260 137Q200 109 140 137Z";
const laserOnCornea = (
  <>
    <path d="M176 0h48l24 119Q200 98 152 119Z" fill={red} opacity=".14" />
    <path d="M176 0 152 119M224 0 248 119" stroke={red} strokeWidth="1.5" opacity=".5" />
    <path d="M152 121Q200 100 248 121" fill="none" stroke={red} strokeWidth="6" strokeDasharray=".1 9" strokeLinecap="round" />
  </>
);
const surfaceSides = <path d="M40 210Q90 147.5 140 124M360 210Q310 147.5 260 124" fill="none" stroke={red} strokeWidth="7" strokeLinecap="round" />;
const bandageLens = <path d="M84 150Q200 38 316 150" fill="none" stroke={navy} strokeWidth="5" strokeLinecap="round" />;

function Drop({ x, y, color = red, size = 1 }: { x: number; y: number; color?: string; size?: number }) {
  return <path transform={`translate(${x} ${y}) scale(${size})`} d="M0-22Q16 2 16 12A16 16 0 0 1-16 12Q-16 2 0-22Z" fill={color} />;
}

/* An eye from the front. look moves the iris sideways, lid lowers the upper eyelid. */
function FaceEye({ x, y = 145, look = 0, lid = 0, dark, highlight }: { x: number; y?: number; look?: number; lid?: number; dark?: boolean; highlight?: boolean }) {
  const line = dark ? "#fff" : navy;
  const top = 58 - lid;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-80 0Q0 ${-top * 2} 80 0Q0 84-80 0Z`} fill="#fff" />
      <circle cx={look} cy="-6" r="33" fill={highlight ? red : dark ? "#6E79C9" : navy} />
      <circle cx={look} cy="-6" r="15" fill={night} />
      <circle cx={look - 10} cy="-17" r="5" fill="#fff" />
      {/* The eyelid covers the part of the iris above it. */}
      <path d={`M-80 0Q0 ${-top * 2} 80 0L80-70H-80Z`} fill={dark ? navy : "#fff"} />
      <path d={`M-80 0Q0 ${-top * 2} 80 0`} fill="none" stroke={line} strokeWidth="6" strokeLinecap="round" />
      <path d="M-80 0Q0 84 80 0" fill="none" stroke={line} strokeWidth="4" strokeLinecap="round" />
      <path d="M-74-62Q0-104 74-62" fill="none" stroke={line} strokeWidth="9" strokeLinecap="round" />
    </g>
  );
}

/* The background shared by the small everyday pictures. */
const table = (
  <>
    <rect width="400" height="260" fill={mist} />
    <path d="M0 200h400v60H0z" fill={haze} />
  </>
);

/* A small street scene for the pictures that show how a disease changes sight. */
const street = (
  <>
    <rect width="240" height="200" fill="#DDE6F7" />
    <path d="M0 120 60 62l40 44 46-62 94 84v72H0z" fill="#8E9BD0" />
    <path d="M0 140h240v60H0z" fill="#9CC59A" />
    <path d="M108 140h24l62 60H46z" fill="#59607F" />
    <path d="M120 148v10M120 168v22" stroke="#fff" strokeWidth="4" />
    <path d="M36 152v-22M206 152v-24" stroke="#7A5638" strokeWidth="6" />
    <circle cx="36" cy="116" r="20" fill="#3F8F5B" />
    <circle cx="206" cy="114" r="20" fill="#3F8F5B" />
    <rect x="96" y="96" width="48" height="30" rx="8" fill={red} />
    <path d="M90 118h60v18H90z" fill={red} />
    <circle cx="100" cy="127" r="4" fill="#fff" />
    <circle cx="140" cy="127" r="4" fill="#fff" />
  </>
);

function TwoViews({ left, right, children }: { left: string; right: string; children: ReactNode }) {
  return (
    <>
      <g transform="translate(14 14)">{street}</g>
      <g transform="translate(306 14)">
        {street}
        {children}
      </g>
      <g fill="none" stroke={navy} strokeWidth="4">
        <rect x="14" y="14" width="240" height="200" rx="4" />
        <rect x="306" y="14" width="240" height="200" rx="4" />
      </g>
      <g fill={navy} fontSize="25" fontWeight="700" textAnchor="middle">
        <text x="134" y="252">{left}</text>
        <text x="426" y="252">{right}</text>
      </g>
    </>
  );
}

const syringe = (
  <g transform="translate(262 64) rotate(24)">
    <path d="M0-26V56" stroke={red} strokeWidth="3.5" strokeLinecap="round" />
    <rect x="-13" y="-92" width="26" height="66" rx="5" fill="#fff" stroke={navy} strokeWidth="4" />
    <path d="M-9-62H9v32H-9z" fill={red} />
    <path d="M0-92v-22M-13-114h26" stroke={navy} strokeWidth="5" strokeLinecap="round" />
  </g>
);

export const moreDrawings = {
  /* ---------- Femto LASIK ---------- */
  lasikHero: {
    viewBox: "0 0 560 540",
    label: "Drawing of an eye from the front, with a round flap edge and a pattern of laser spots",
    content: (
      <FrontEye>
        <path d={`M${point(280, 270, 146, -60)}A146 146 0 1 1 ${point(280, 270, 146, -120)}`} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <path d={range(6).map((ring) => range(8 + ring * 7).map((i) => `M${point(280, 270, 20 + ring * 19, (i * 360) / (8 + ring * 7))}h.1`).join("")).join("")} stroke="#FF5A60" strokeWidth="6" strokeLinecap="round" />
      </FrontEye>
    ),
  },
  lasikLabelled: {
    viewBox: "0 0 480 350",
    label: "Side view of the cornea. Labels show the lifted flap, the laser, the reshaped area and the cornea",
    content: (
      <>
        <g transform="translate(40 40)">
          <CorneaBase>
            <path d="M140 124Q200 96 260 124L260 137Q200 109 140 137Z" fill="#fff" />
            {laserOnCornea}
            <path d={flap} transform="rotate(100 260 131)" fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
          </CorneaBase>
        </g>
        <Labels
          lines="M88 57H212M112 118H140L190 156M338 90H372M58 282 104 244"
          items={[
            [20, 64, "Laser"],
            [2, 112, "Reshaped"],
            [2, 137, "area"],
            [380, 97, "Flap"],
            [10, 306, "Cornea"],
          ]}
        />
      </>
    ),
  },
  lasikFlap: {
    viewBox: "0 0 400 290",
    label: "A laser makes a thin flap in the front of the cornea",
    content: (
      <CorneaBase>
        <path d="M184 0h32l44 137Q200 109 140 137Z" fill={violet} opacity=".14" />
        <path d="M140 124V137Q200 109 260 137" fill="none" stroke={violet} strokeWidth="6" strokeDasharray=".1 9" strokeLinecap="round" />
      </CorneaBase>
    ),
  },
  lasikLaser: {
    viewBox: "0 0 400 290",
    label: "The flap is folded back and a second laser reshapes the cornea",
    content: (
      <CorneaBase>
        <path d={flap} fill="#fff" />
        {laserOnCornea}
        <path d={flap} transform="rotate(100 260 131)" fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
      </CorneaBase>
    ),
  },
  lasikClosed: {
    viewBox: "0 0 400 290",
    label: "The flap is back in place over a flatter cornea",
    content: (
      <CorneaBase>
        <path d="M134 126Q200 84 266 126L260 112Q200 60 140 112Z" fill="#fff" />
        <path d="M134 128Q200 102 266 128L262 142Q200 118 138 142Z" fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
        <path d="M100 151Q200 60 300 151" fill="none" stroke={red} strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
      </CorneaBase>
    ),
  },

  /* ---------- PRK ---------- */
  prkHero: {
    viewBox: "0 0 560 540",
    label: "Drawing of an eye from the front. The laser works on a round area of the surface, with no flap",
    content: (
      <FrontEye>
        <circle cx="280" cy="270" r="136" fill="#FF5A60" fillOpacity=".16" stroke={pink} strokeWidth="5" strokeDasharray="2 11" strokeLinecap="round" />
        <path d={spotGrid(196, 186, 9, 21)} stroke="#FF5A60" strokeWidth="6" strokeLinecap="round" />
      </FrontEye>
    ),
  },
  prkLabelled: {
    viewBox: "0 0 480 350",
    label: "Side view of the cornea. Labels show the laser, the thin surface layer, the treated area and the cornea",
    content: (
      <>
        <g transform="translate(40 40)">
          <CorneaBase>
            {laserOnCornea}
            {surfaceSides}
          </CorneaBase>
        </g>
        <Labels
          lines="M88 57H212M112 118H140L190 156M390 118 352 192M58 282 104 244"
          items={[
            [20, 64, "Laser"],
            [2, 112, "Treated"],
            [2, 137, "area"],
            [478, 80, "Surface", "end"],
            [478, 105, "layer", "end"],
            [10, 306, "Cornea"],
          ]}
        />
      </>
    ),
  },
  prkNoFlap: {
    viewBox: "0 0 560 335",
    label: "Two corneas from the front. PRK treats an area of the surface with no cut. LASIK has a long cut around a flap",
    content: (
      <>
        {[145, 415].map((x) => (
          <g key={x}>
            <circle cx={x} cy="135" r="110" fill="#fff" stroke={navy} strokeWidth="3" />
            <circle cx={x} cy="135" r="94" fill={haze} fillOpacity=".55" />
            <circle cx={x} cy="135" r="34" fill={navy} />
            <circle cx={x - 12} cy="122" r="7" fill="#fff" />
          </g>
        ))}
        <circle cx="145" cy="135" r="74" fill={red} fillOpacity=".12" stroke={red} strokeWidth="5" strokeDasharray=".1 11" strokeLinecap="round" />
        <path d={`M${point(415, 135, 78, -45)}A78 78 0 1 1 ${point(415, 135, 78, -135)}`} fill="none" stroke={red} strokeWidth="7" strokeLinecap="round" />
        <g textAnchor="middle">
          <text x="145" y="286" fontSize="29" fontWeight="700" fill={navy}>PRK</text>
          <text x="415" y="286" fontSize="29" fontWeight="700" fill={navy}>LASIK</text>
          <text x="145" y="319" fontSize="25" fill="#475569">no flap</text>
          <text x="415" y="319" fontSize="25" fill="#475569">flap edge</text>
        </g>
      </>
    ),
  },
  prkSurface: {
    viewBox: "0 0 400 290",
    label: "The thin surface layer in the middle of the cornea is removed",
    content: (
      <CorneaBase>
        {surfaceSides}
        <path d="M146 100Q200 74 254 100" fill="none" stroke={red} strokeWidth="7" strokeLinecap="round" strokeDasharray="14 11" />
        <path d="M200 78V34M188 47l12-14 12 14" fill="none" stroke={navy} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </CorneaBase>
    ),
  },
  prkLaser: {
    viewBox: "0 0 400 290",
    label: "The laser reshapes the front of the cornea",
    content: (
      <CorneaBase>
        {laserOnCornea}
        {surfaceSides}
      </CorneaBase>
    ),
  },
  prkHeal: {
    viewBox: "0 0 400 290",
    label: "A soft contact lens covers the cornea while the surface layer grows back",
    content: (
      <CorneaBase>
        {surfaceSides}
        <path d="M140 124Q200 96 260 124" fill="none" stroke={red} strokeWidth="6" strokeDasharray=".1 10" strokeLinecap="round" />
        {bandageLens}
      </CorneaBase>
    ),
  },

  /* ---------- Corneal cross-linking ---------- */
  cxlHero: {
    viewBox: "0 0 560 430",
    label: "A cone-shaped cornea under ultraviolet light, with two vitamin drops falling",
    content: (
      <>
        <path d="M214 0h132l66 330H148z" fill="#A996FF" opacity=".28" />
        <path d="M248 0h64l32 210H216z" fill="#A996FF" opacity=".3" />
        <path d="M40 340C170 290 238 128 280 128S390 290 520 340L486 350C376 312 322 164 280 164S184 312 74 350Z" fill="#6E79C9" fillOpacity=".75" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
        <path d="M262 142 298 200M298 142 262 200M234 186 212 240M326 186 348 240M222 200 190 262M338 200 370 262M176 276 158 306M384 276 402 306" stroke={pink} strokeWidth="4" strokeLinecap="round" />
        <path d="M84 376Q170 362 232 384M476 376Q390 362 328 384" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeOpacity=".8" />
        <Drop x={104} y={120} color="#F7D154" size={1.7} />
        <Drop x={456} y={190} color="#F7D154" size={1.3} />
      </>
    ),
  },
  coneCompare: {
    viewBox: "0 0 860 330",
    label: "Two corneas from the side. The healthy one is an even dome. The one with keratoconus is thinner and bulges into a cone",
    content: (
      <>
        <g transform="translate(10 -10)"><CorneaBase /></g>
        <g transform="translate(450 -10)">
          <CorneaBase cone>
            <path d="M40 210Q200 10 360 210" fill="none" stroke={red} strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
          </CorneaBase>
        </g>
        <g fill={navy} fontSize="32" fontWeight="700" textAnchor="middle">
          <text x="210" y="318">Healthy cornea</text>
          <text x="650" y="318">Keratoconus</text>
        </g>
      </>
    ),
  },
  cxlFibres: {
    viewBox: "0 0 560 300",
    label: "Fibres of the cornea. Before treatment there are few links between them. After treatment there are more",
    content: (
      <>
        {[20, 306].map((x) => (
          <g key={x} transform={`translate(${x} 20)`}>
            <rect width="234" height="206" rx="18" fill={mist} />
            <path d={range(5).map((i) => `M18 ${32 + i * 36}q25-12 50 0t50 0 50 0 48 0`).join("")} fill="none" stroke={navy} strokeWidth="7" strokeLinecap="round" />
          </g>
        ))}
        <path d="M88 60v18M186 132v18" stroke={red} strokeWidth="6" strokeLinecap="round" />
        <path
          d={range(4).map((row) => range(5).map((i) => `M${344 + i * 38 + (row % 2) * 12} ${59 + row * 36}v20`).join("")).join("")}
          stroke={red}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <g fill={navy} fontSize="25" fontWeight="700" textAnchor="middle">
          <text x="137" y="266">Before</text>
          <text x="423" y="266">After</text>
        </g>
      </>
    ),
  },
  cxlDrops: {
    viewBox: "0 0 400 290",
    label: "Vitamin drops fall on the cornea",
    content: (
      <CorneaBase cone>
        <Drop x={212} y={34} color="#EDB91A" />
        <Drop x={128} y={72} color="#EDB91A" size={0.8} />
        <Drop x={296} y={72} color="#EDB91A" size={0.8} />
      </CorneaBase>
    ),
  },
  cxlLight: {
    viewBox: "0 0 400 290",
    label: "Ultraviolet light shines on the cornea and links form inside it",
    content: (
      <CorneaBase cone>
        <path d="M172 0h80l54 150Q250 62 212 62T118 150Z" fill={violet} opacity=".2" />
        <path d="M172 0h80v12h-80z" fill={violet} />
        <path d="M204 66 220 84M220 66 204 84M182 92l-12 20M242 92l12 20M160 122l-14 20M264 122l14 20" stroke={red} strokeWidth="4" strokeLinecap="round" />
      </CorneaBase>
    ),
  },
  cxlLens: {
    viewBox: "0 0 400 290",
    label: "A soft contact lens protects the cornea while it heals",
    content: (
      <CorneaBase cone>
        <path d="M94 158C150 108 176 38 212 38S274 108 330 158" fill="none" stroke={red} strokeWidth="5" strokeLinecap="round" />
      </CorneaBase>
    ),
  },

  /* ---------- Boston keratoprosthesis ---------- */
  kproHero: {
    viewBox: "0 0 560 540",
    label: "Drawing of an eye from the front with an artificial cornea: a clear centre, a ring of small holes and stitches around the donor cornea",
    content: (
      <FrontEye>
        <circle cx="280" cy="270" r="150" fill="#fff" fillOpacity=".16" stroke="#fff" strokeWidth="4" />
        <path d={range(16).map((i) => `M${point(280, 270, 138, i * 22.5)}L${point(280, 270, 166, i * 22.5)}`).join("")} stroke={pink} strokeWidth="5" strokeLinecap="round" />
        <path d={range(8).map((i) => `M${point(280, 270, 108, i * 45 + 22)}h.1`).join("")} stroke={night} strokeWidth="19" strokeLinecap="round" />
        <circle cx="280" cy="270" r="74" fill="none" stroke="#fff" strokeWidth="7" />
      </FrontEye>
    ),
  },
  kproLabelled: {
    viewBox: "0 0 560 330",
    label: "Side view of the artificial cornea: a clear front part, a ring of donor cornea and a back plate with small holes",
    content: (
      <>
        <path d="M40 240Q130 128 232 110V146Q140 162 70 244ZM520 240Q430 128 328 110V146Q420 162 490 244Z" fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
        <path d="M190 98Q280 56 370 98L366 110H312V190H248V110H194Z" fill="#fff" stroke={red} strokeWidth="5" strokeLinejoin="round" />
        <path d="M176 176Q210 158 244 152V166Q212 172 184 190ZM384 176Q350 158 316 152V166Q348 172 376 190Z" fill={navy} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
        <Labels
          lines="M280 40V72M108 150 124 172M432 246 366 184"
          items={[
            [280, 30, "Clear front part", "middle"],
            [6, 116, "Donor"],
            [6, 141, "cornea"],
            [440, 268, "Back plate", "middle"],
          ]}
        />
        <path d="M280 316V204M268 218l12-14 12 14" fill="none" stroke={red} strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />
        <text x="266" y="298" textAnchor="end" fontSize="22" fontWeight="700" fill={navy}>Path of light</text>
      </>
    ),
  },
  kproCompare: {
    viewBox: "0 0 560 300",
    label: "Two eyes from the front. A scarred cornea hides the pupil. With the artificial cornea there is a clear centre",
    content: (
      <>
        {[145, 415].map((x) => (
          <g key={x}>
            <circle cx={x} cy="130" r="112" fill="#fff" stroke={navy} strokeWidth="3" />
            <circle cx={x} cy="130" r="94" fill={haze} />
            <circle cx={x} cy="130" r="34" fill={navy} />
          </g>
        ))}
        <path d="M66 100q20-54 76-60t88 40-4 92-84 46-74-40-2-78z" fill="#F4F4F6" fillOpacity=".93" stroke="#B9BDD2" strokeWidth="3" />
        <path d="M102 104q24-24 54-14M112 164q30 20 66-6M160 116q14 10 12 28" fill="none" stroke="#B9BDD2" strokeWidth="5" strokeLinecap="round" />
        <circle cx="415" cy="130" r="80" fill="#fff" fillOpacity=".5" stroke={red} strokeWidth="4" />
        <path d={range(8).map((i) => `M${point(415, 130, 58, i * 45 + 22)}h.1`).join("")} stroke={navy} strokeWidth="12" strokeLinecap="round" />
        <circle cx="415" cy="130" r="38" fill={night} stroke={red} strokeWidth="5" />
        <circle cx="403" cy="118" r="7" fill="#fff" />
        <g fill={navy} fontSize="26" fontWeight="700" textAnchor="middle">
          <text x="145" y="284">Scarred cornea</text>
          <text x="415" y="284">Artificial cornea</text>
        </g>
      </>
    ),
  },
  kproBuild: {
    viewBox: "0 0 400 290",
    label: "The front part, the donor cornea and the back plate fit together",
    content: (
      <>
        <path d="M120 62Q200 24 280 62L276 72H228V112H172V72H124Z" fill="#fff" stroke={red} strokeWidth="5" strokeLinejoin="round" />
        <path d="M70 184Q120 140 172 134V160Q126 166 88 194ZM330 184Q280 140 228 134V160Q274 166 312 194Z" fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
        <path d="M116 244Q200 204 284 244" fill="none" stroke={navy} strokeWidth="13" strokeDasharray="22 8" />
        <path d="M200 124v66M188 178l12 14 12-14" fill="none" stroke={navy} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  kproPlace: {
    viewBox: "0 0 400 290",
    label: "The artificial cornea is stitched to the eye",
    content: (
      <>
        <path d="M66 236Q110 230 158 242M334 236Q290 230 242 242" fill="none" stroke={navy} strokeWidth="9" strokeLinecap="round" />
        <path d="M30 220Q90 142 172 124V152Q104 166 56 222ZM370 220Q310 142 228 124V152Q296 166 344 222Z" fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
        <path d="M132 112Q200 76 268 112L264 122H226V180H174V122H136Z" fill="#fff" stroke={red} strokeWidth="5" strokeLinejoin="round" />
        <path d="M60 162l26 30M314 192l26-30" stroke={red} strokeWidth="5" strokeLinecap="round" />
      </>
    ),
  },
  kproLens: {
    viewBox: "0 0 400 290",
    label: "A soft contact lens covers the artificial cornea",
    content: (
      <>
        <path d="M66 236Q110 230 158 242M334 236Q290 230 242 242" fill="none" stroke={navy} strokeWidth="9" strokeLinecap="round" />
        <path d="M30 220Q90 142 172 124V152Q104 166 56 222ZM370 220Q310 142 228 124V152Q296 166 344 222Z" fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
        <path d="M132 112Q200 76 268 112L264 122H226V180H174V122H136Z" fill="#fff" stroke={red} strokeWidth="5" strokeLinejoin="round" />
        <path d="M58 162Q200 0 342 162" fill="none" stroke={violet} strokeWidth="6" strokeLinecap="round" />
      </>
    ),
  },

  /* ---------- Cataract surgery ---------- */
  cataractHero: { viewBox: sideBox, label: "Drawing of an eye from the side with a cloudy lens", content: <SideEye dark lens="cloudy"><path d="M84 160 206 178M84 240 206 222" stroke={pink} strokeWidth="4" strokeLinecap="round" /><path d="M258 180 330 150M260 192 344 184M260 208 340 224M258 220 324 252" stroke={pink} strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" /></SideEye> },
  cataractLabelled: {
    viewBox: "0 0 560 400",
    label: "Side view of an eye. Labels show the light coming in, the cloudy lens and the retina. The light scatters behind the lens",
    content: (
      <>
        <SideEye lens="cloudy">
          <path d="M20 160 206 178M20 240 206 222" stroke={red} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M258 180 330 150M260 192 344 184M260 208 340 224M258 220 324 252" stroke={red} strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
        </SideEye>
        <Labels lines="M228 254V352M440 180H474" items={[[14, 140, "Light"], [228, 380, "Cloudy lens", "middle"], [480, 187, "Retina"]]} />
      </>
    ),
  },
  cataractView: {
    viewBox: "0 0 560 264",
    label: "The same street seen clearly and as it may look with a cataract, faded and yellowish",
    content: <TwoViews left="Clear lens" right="With cataract"><rect width="240" height="200" fill="#E9DDBB" opacity=".72" /></TwoViews>,
  },
  phacoOpen: {
    viewBox: sideBox,
    label: "A small opening is made at the edge of the cornea",
    content: <SideEye lens="cloudy"><path d="M118 84 172 132" stroke={red} strokeWidth="7" strokeLinecap="round" /><circle cx="168" cy="128" r="18" fill="none" stroke={red} strokeWidth="4" /></SideEye>,
  },
  phacoBreak: {
    viewBox: sideBox,
    label: "A thin ultrasound tip breaks up the cloudy lens and removes it",
    content: (
      <SideEye lens="none">
        <ellipse cx="228" cy="200" rx="25" ry="54" fill="none" stroke={navy} strokeWidth="2.5" strokeDasharray="5 5" />
        <path d="M216 214l14-8 10 12-12 12zM224 236l12-4 2 10-10 4zM232 176l10 4-4 14-10-6z" fill="#D9C9A3" stroke="#A48B52" strokeWidth="3" strokeLinejoin="round" />
        <path d="M100 66 222 192" stroke={red} strokeWidth="9" strokeLinecap="round" />
        <path d="M232 204q10-2 12-12M238 212q16-4 18-20" fill="none" stroke={red} strokeWidth="3" strokeLinecap="round" />
      </SideEye>
    ),
  },
  phacoImplant: { viewBox: sideBox, label: "A clear artificial lens sits where the cloudy lens was", content: <SideEye lens="implant"><path d="M84 160 224 186 440 200 224 214 84 240" fill="none" stroke={red} strokeWidth="3" strokeLinejoin="round" opacity=".6" /></SideEye> },

  /* ---------- ICL ---------- */
  iclHero: { viewBox: sideBox, label: "Drawing of an eye from the side with a thin lens between the iris and the natural lens", content: <SideEye dark><path d="M192 138Q214 200 192 262" transform="translate(6 0)" fill="none" stroke="#FF5A60" strokeWidth="9" strokeLinecap="round" /></SideEye> },
  iclLabelled: {
    viewBox: "0 0 560 400",
    label: "Side view of an eye. Labels show the iris, the ICL and the natural lens behind it",
    content: (
      <>
        <SideEye><path d="M198 138Q216 200 198 262" fill="none" stroke={red} strokeWidth="8" strokeLinecap="round" /></SideEye>
        <Labels lines="M98 84 176 130M98 312 202 246M240 252 262 352" items={[[56, 74, "Iris"], [54, 336, "ICL"], [262, 380, "Natural lens", "middle"]]} />
      </>
    ),
  },
  iclLens: {
    viewBox: "0 0 560 330",
    label: "Drawing of the ICL from the front: a clear round centre with four soft corners",
    content: (
      <>
        <path d="M130 58Q150 92 190 78H370Q410 92 430 58Q452 80 420 108V192Q452 220 430 242Q410 208 370 222H190Q150 208 130 242Q108 220 140 192V108Q108 80 130 58Z" fill={mist} stroke={navy} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="280" cy="150" r="66" fill="#fff" stroke={red} strokeWidth="5" />
        <circle cx="280" cy="150" r="5" fill={navy} />
        <Labels lines="M280 216V278M432 236 452 278" items={[[280, 304, "Clear optical centre", "middle"], [476, 304, "Soft corner", "middle"]]} />
      </>
    ),
  },
  iclFold: {
    viewBox: sideBox,
    label: "The folded lens goes in through a small opening at the edge of the cornea",
    content: <SideEye><path d="M92 76 156 128" stroke={navy} strokeWidth="16" strokeLinecap="round" /><path d="M150 124 176 150" stroke={red} strokeWidth="10" strokeLinecap="round" /></SideEye>,
  },
  iclOpenOut: {
    viewBox: sideBox,
    label: "The lens unfolds in front of the iris",
    content: <SideEye><path d="M160 158Q174 200 160 242" fill="none" stroke={red} strokeWidth="8" strokeLinecap="round" /><path d="M136 176 144 160M136 224 144 240" stroke={red} strokeWidth="4" strokeLinecap="round" /></SideEye>,
  },
  iclPlaced: { viewBox: sideBox, label: "The lens sits behind the iris and in front of the natural lens", content: <SideEye><path d="M198 138Q216 200 198 262" fill="none" stroke={red} strokeWidth="8" strokeLinecap="round" /></SideEye> },

  /* ---------- Trifocal and premium lenses ---------- */
  trifocalHero: {
    viewBox: "0 0 560 430",
    label: "A lens with rings sends light to three distances: far, middle and near",
    content: (
      <>
        <circle cx="180" cy="200" r="150" fill="#6E79C9" fillOpacity=".35" stroke="#fff" strokeWidth="4" />
        {[122, 96, 72, 50, 30].map((r, i) => (
          <circle key={r} cx="180" cy="200" r={r} fill="none" stroke={i % 2 ? pink : "#fff"} strokeOpacity=".85" strokeWidth="4" />
        ))}
        <path d="M74 94Q30 50 92 26M286 306Q330 350 268 374" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        <path d="M214 178 404 76M222 200H404M214 222 404 324" stroke={pink} strokeWidth="4" strokeDasharray="1 11" strokeLinecap="round" />
        <g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M420 104l38-60 24 34 14-18 34 44z" />
          <path d="M432 168h84v50h-84zM418 234h112" />
          <rect x="450" y="284" width="48" height="82" rx="9" />
          <path d="M464 304h20M464 320h20" />
        </g>
      </>
    ),
  },
  trifocalRings: {
    viewBox: "0 0 600 330",
    label: "A standard lens has one focus. A trifocal lens has rings that share the light between far, middle and near",
    content: (
      <>
        {[145, 455].map((x) => (
          <g key={x}>
            <path d={`M${x - 72} 62Q${x - 122} 30 ${x - 76} 10M${x + 72} 206Q${x + 122} 238 ${x + 76} 258`} fill="none" stroke={navy} strokeWidth="6" strokeLinecap="round" />
            <circle cx={x} cy="134" r="102" fill={mist} stroke={navy} strokeWidth="4" />
          </g>
        ))}
        {[82, 64, 47, 32, 18].map((r, i) => (
          <circle key={r} cx="455" cy="134" r={r} fill="none" stroke={i % 2 ? navy : red} strokeWidth="4" />
        ))}
        <g fill={navy} fontSize="25" fontWeight="700" textAnchor="middle">
          <text x="145" y="300">Standard lens</text>
          <text x="455" y="300">Trifocal lens</text>
        </g>
      </>
    ),
  },
  lensRanges: {
    viewBox: "0 0 560 390",
    label: "A standard lens usually covers far distances. An extended-focus lens covers far and middle distances. A trifocal lens covers near, middle and far",
    content: (
      <>
        {[
          { y: 34, name: "Standard lens", x: 380, width: 160 },
          { y: 134, name: "Extended-focus lens", x: 200, width: 340 },
          { y: 234, name: "Trifocal lens", x: 20, width: 520 },
        ].map((row, i) => (
          <g key={row.name}>
            <text x="20" y={row.y - 8} fontSize="23" fontWeight="700" fill={navy}>{row.name}</text>
            <rect x="20" y={row.y + 4} width="520" height="42" rx="21" fill={mist} />
            <rect x={row.x} y={row.y + 4} width={row.width} height="42" rx="21" fill={i === 2 ? red : navy} />
          </g>
        ))}
        <path d="M24 318h512M36 308l-12 10 12 10M524 308l12 10-12 10" fill="none" stroke={navy} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <g fill={navy} fontSize="24" fontWeight="700" textAnchor="middle">
          <text x="85" y="362">Phone</text>
          <text x="280" y="362">Computer</text>
          <text x="470" y="362">Road</text>
        </g>
      </>
    ),
  },
  lensMeasure: {
    viewBox: sideBox,
    label: "A light beam measures the length of the eye",
    content: <SideEye lens="cloudy"><path d="M92 200H436" stroke={red} strokeWidth="4" strokeDasharray="10 8" /><path d="M136 340H448M148 330l-12 10 12 10M436 330l12 10-12 10" fill="none" stroke={red} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></SideEye>,
  },
  trifocalPlaced: { viewBox: sideBox, label: "A lens with rings sits where the natural lens was", content: <SideEye lens="rings"><path d="M240 186 432 160M240 200H438M240 214 432 240" stroke={red} strokeWidth="3.5" strokeDasharray="1 9" strokeLinecap="round" /></SideEye> },

  /* ---------- Refractive lens exchange ---------- */
  rleHero: {
    viewBox: sideBox,
    label: "Drawing of an eye from the side. Light passes through an artificial lens and meets on the retina",
    content: <SideEye dark lens="implant"><path d="M84 148 228 172 438 200 228 228 84 252" fill="#FF5A60" fillOpacity=".16" stroke={pink} strokeWidth="4" strokeLinejoin="round" /><circle cx="438" cy="200" r="9" fill="#fff" /></SideEye>,
  },
  rleCompare: {
    viewBox: "0 0 920 400",
    label: "Two eyes from the side: one with the natural lens and one with an artificial lens",
    content: (
      <>
        <g transform="translate(-60 -10)"><SideEye /></g>
        <g transform="translate(400 -10)"><SideEye lens="implant" /></g>
        <g fill={navy} fontSize="34" fontWeight="700" textAnchor="middle">
          <text x="240" y="386">Natural lens</text>
          <text x="700" y="386">Artificial lens</text>
        </g>
      </>
    ),
  },
  rleMeasure: {
    viewBox: sideBox,
    label: "A light beam measures the length of an eye with a clear lens",
    content: <SideEye><path d="M92 200H436" stroke={red} strokeWidth="4" strokeDasharray="10 8" /><path d="M136 340H448M148 330l-12 10 12 10M436 330l12 10-12 10" fill="none" stroke={red} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></SideEye>,
  },
  rleRemove: {
    viewBox: sideBox,
    label: "A thin ultrasound tip breaks up the natural lens and removes it",
    content: (
      <SideEye lens="none">
        <ellipse cx="228" cy="200" rx="25" ry="54" fill="none" stroke={navy} strokeWidth="2.5" strokeDasharray="5 5" />
        <path d="M216 214l14-8 10 12-12 12zM224 236l12-4 2 10-10 4zM232 176l10 4-4 14-10-6z" fill="#fff" stroke={navy} strokeWidth="3" strokeLinejoin="round" />
        <path d="M100 66 222 192" stroke={red} strokeWidth="9" strokeLinecap="round" />
      </SideEye>
    ),
  },

  /* ---------- Retina: diabetic eye care, retinal surgery, injections and Pascal laser ---------- */
  diabeticHero: { viewBox: "55 5 290 280", label: "Drawing of a retina with small bleeds and yellow deposits caused by diabetes", content: <Retina>{damage}</Retina> },
  diabeticCompare: {
    viewBox: "0 0 620 340",
    label: "Two retinas side by side: a healthy one, and one with small bleeds and yellow deposits caused by diabetes",
    content: (
      <>
        <g transform="translate(-50 0)"><Retina /></g>
        <g transform="translate(270 0)"><Retina>{damage}</Retina></g>
        <g fill={navy} fontSize="25" fontWeight="700" textAnchor="middle">
          <text x="150" y="322">Healthy retina</text>
          <text x="470" y="322">Diabetic retinopathy</text>
        </g>
      </>
    ),
  },
  diabeticView: {
    viewBox: "0 0 560 264",
    label: "The same street seen clearly and with dark patches that diabetic eye disease can cause",
    content: (
      <TwoViews left="Healthy sight" right="Advanced disease">
        <g fill={night} opacity=".82">
          <ellipse cx="70" cy="62" rx="26" ry="20" />
          <ellipse cx="164" cy="82" rx="30" ry="22" />
          <ellipse cx="112" cy="150" rx="20" ry="16" />
          <ellipse cx="206" cy="154" rx="18" ry="22" />
          <circle cx="28" cy="130" r="11" />
          <circle cx="122" cy="34" r="9" />
        </g>
      </TwoViews>
    ),
  },
  retinaScan: {
    viewBox: "0 0 400 290",
    label: "A scan showing the layers of the retina with swelling under the centre",
    content: (
      <>
        <rect x="20" y="24" width="360" height="242" rx="16" fill={night} />
        <path d="M36 120Q110 116 150 88T200 92 250 88 364 120V198H36Z" fill="#6E79C9" />
        <path d="M36 142Q120 138 156 116T244 116 364 142M36 162Q130 160 164 142T236 142 364 162" fill="none" stroke="#D5DAF6" strokeWidth="5" />
        <path d="M36 198h328" stroke={pink} strokeWidth="9" />
        <g fill={night}>
          <ellipse cx="172" cy="164" rx="20" ry="13" />
          <ellipse cx="216" cy="160" rx="16" ry="15" />
          <ellipse cx="250" cy="172" rx="11" ry="8" />
        </g>
        <path d="M200 40v26M189 56l11 12 11-12" fill="none" stroke="#FF5A60" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  retinaScanDry: {
    viewBox: "0 0 400 290",
    label: "A scan showing a retina with less swelling and the normal dip in the centre",
    content: (
      <>
        <rect x="20" y="24" width="360" height="242" rx="16" fill={night} />
        <path d="M36 126H146Q180 126 200 150Q220 126 254 126H364V198H36Z" fill="#6E79C9" />
        <path d="M36 148H146Q180 148 200 162Q220 148 254 148H364M36 174H364" fill="none" stroke="#D5DAF6" strokeWidth="5" />
        <path d="M36 198h328" stroke={pink} strokeWidth="9" />
        <circle cx="322" cy="72" r="24" fill="#17854B" />
        <path d="m311 72 8 9 15-18" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  retinaLaser: { viewBox: "0 0 400 290", label: "Laser spots placed around the outside of the retina, away from the centre", content: <Retina><path d={outerSpots} stroke="#fff" strokeWidth="8" strokeLinecap="round" /></Retina> },
  eyeInjection: { viewBox: "80 -46 440 412", label: "A fine needle puts medicine into the gel inside the eye, through the white of the eye", content: <SideEye>{syringe}<Drop x={264} y={168} size={0.8} /></SideEye> },
  eyeInjectionCard: { viewBox: "50 -56 500 412", label: "A fine needle puts medicine into the gel inside the eye", content: <SideEye>{syringe}<Drop x={264} y={168} size={0.8} /></SideEye> },
  injectionHero: {
    viewBox: "80 -50 440 420",
    label: "Drawing of an eye from the side with a fine needle placing medicine inside",
    content: (
      <SideEye dark>
        <g transform="translate(262 64) rotate(24)">
          <path d="M0-26V56" stroke={pink} strokeWidth="4" strokeLinecap="round" />
          <rect x="-13" y="-92" width="26" height="66" rx="5" fill="#fff" />
          <path d="M-9-62H9v32H-9z" fill={red} />
          <path d="M0-92v-14M-13-106h26" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </g>
        <Drop x={276} y={170} color="#FF5A60" size={0.9} />
        <circle cx="318" cy="200" r="6" fill="#FF5A60" />
        <circle cx="346" cy="186" r="5" fill="#FF5A60" />
        <circle cx="352" cy="220" r="5" fill="#FF5A60" />
      </SideEye>
    ),
  },
  maculaSwelling: {
    viewBox: "0 0 600 270",
    label: "Two cross-sections of the centre of the retina. The healthy one has a smooth dip. The swollen one is thicker, with pockets of fluid",
    content: (
      <>
        <path d="M14 94H94Q126 94 145 122Q164 94 196 94H276V190H14Z" fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
        <path d="M324 96Q380 92 410 68T455 60 500 68 586 96V190H324Z" fill={haze} stroke={navy} strokeWidth="3" strokeLinejoin="round" />
        <path d="M14 194h262M324 194h262" stroke={red} strokeWidth="9" />
        <g fill="#fff" stroke={red} strokeWidth="3">
          <ellipse cx="426" cy="130" rx="24" ry="17" />
          <ellipse cx="482" cy="124" rx="21" ry="20" />
          <ellipse cx="454" cy="165" rx="20" ry="11" />
        </g>
        <g fill={navy} fontSize="25" fontWeight="700" textAnchor="middle">
          <text x="145" y="244">Healthy centre</text>
          <text x="455" y="244">Swollen centre</text>
        </g>
      </>
    ),
  },
  retinalHero: {
    viewBox: sideBox,
    label: "Drawing of an eye from the side. Part of the retina has come away from the back of the eye",
    content: <SideEye dark detached><path d="M214 72 330 172M222 326 322 236" stroke="#fff" strokeWidth="6" strokeLinecap="round" /><path d="M196 56l22 20M204 340l20-16" stroke="#fff" strokeWidth="15" strokeLinecap="round" /></SideEye>,
  },
  detachedLabelled: {
    viewBox: "0 0 580 400",
    label: "Side view of an eye. Labels show the gel, the detached part of the retina and the optic nerve",
    content: (
      <>
        <SideEye detached />
        <text x="306" y="262" textAnchor="middle" fontSize="22" fontWeight="700" fill={navy}>Gel</text>
        <Labels lines="M382 168 462 88M478 284 500 316" items={[[466, 60, "Detached"], [466, 85, "retina"], [508, 340, "Optic nerve", "middle"]]} />
      </>
    ),
  },
  retinalSigns: {
    viewBox: "0 0 560 264",
    label: "The same street seen clearly and with floating spots, flashes and a dark shadow from one side",
    content: (
      <TwoViews left="Usual sight" right="Warning signs">
        <path d="M0 0h84q30 46 8 100t10 100H0z" fill={night} opacity=".86" />
        <path d="M128 50q8-12 16 0t14 2M176 96q-8 10 2 16M146 152q10-8 18 2" fill="none" stroke={night} strokeWidth="4" strokeLinecap="round" />
        <circle cx="198" cy="62" r="5" fill={night} />
        <circle cx="128" cy="86" r="4" fill={night} />
        <path d="m212 14-14 20h12l-8 20" fill="none" stroke="#F7B21A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </TwoViews>
    ),
  },
  retinalOpenings: {
    viewBox: sideBox,
    label: "Fine instruments enter through very small openings and remove the gel",
    content: <SideEye detached><path d="M214 72 322 176M222 326 318 238" stroke={navy} strokeWidth="5" strokeLinecap="round" /><path d="M198 58l20 18M206 340l20-16" stroke={navy} strokeWidth="14" strokeLinecap="round" /></SideEye>,
  },
  retinalSeal: {
    viewBox: sideBox,
    label: "The retina is flat again and laser spots seal the area around the tear",
    content: <SideEye><path d="M214 72 398 148" stroke={navy} strokeWidth="5" strokeLinecap="round" /><path d="M198 64l20 10" stroke={navy} strokeWidth="14" strokeLinecap="round" /><path d={range(5).map((i) => `M${point(300, 200, 126, -44 + i * 11)}h.1`).join("")} stroke="#F0A51E" strokeWidth="12" strokeLinecap="round" /></SideEye>,
  },
  retinalGas: {
    viewBox: sideBox,
    label: "A gas bubble inside the eye holds the retina in place",
    content: <SideEye><circle cx="338" cy="184" r="86" fill="#fff" stroke={red} strokeWidth="5" strokeDasharray="12 7" /><path d="M294 146q14-22 38-26" fill="none" stroke={haze} strokeWidth="9" strokeLinecap="round" /><text x="338" y="194" textAnchor="middle" fontSize="28" fontWeight="700" fill={navy}>Gas</text></SideEye>,
  },
  pascalHero: { viewBox: "55 5 290 280", label: "Drawing of a retina with square patterns of laser spots", content: <Retina><path d={[spotGrid(118, 56, 4, 12), spotGrid(196, 22, 4, 12), spotGrid(112, 200, 4, 12), spotGrid(186, 222, 4, 12), spotGrid(292, 96, 3, 12), spotGrid(292, 164, 3, 12), spotGrid(76, 122, 3, 12)].join("")} stroke={red} strokeWidth="7" strokeLinecap="round" /></Retina> },
  spotCompare: {
    viewBox: "0 0 560 290",
    label: "An older laser places one spot at a time. Pascal places a square pattern of spots at once",
    content: (
      <>
        <rect x="24" y="14" width="236" height="206" rx="18" fill="#F8D3CC" />
        <rect x="300" y="14" width="236" height="206" rx="18" fill="#F8D3CC" />
        <path d="M74 76h.1M112 98h.1M148 68h.1M190 90h.1" stroke="#fff" strokeWidth="22" strokeLinecap="round" />
        <path d="M150 146h.1" stroke={red} strokeWidth="22" strokeLinecap="round" />
        <path d={spotGrid(343, 42, 5, 37)} stroke={red} strokeWidth="22" strokeLinecap="round" />
        <g fill={navy} fontSize="25" fontWeight="700" textAnchor="middle">
          <text x="142" y="260">One at a time</text>
          <text x="418" y="260">Pattern at once</text>
        </g>
      </>
    ),
  },
  widePupil: {
    viewBox: "0 0 400 290",
    label: "Drops make the pupil wider",
    content: (
      <>
        {[{ x: 100, r: 14 }, { x: 300, r: 36 }].map((eye) => (
          <g key={eye.x}>
            <circle cx={eye.x} cy="170" r="78" fill="#fff" stroke={navy} strokeWidth="4" />
            <circle cx={eye.x} cy="170" r="52" fill={haze} stroke={navy} strokeWidth="3" />
            <circle cx={eye.x} cy="170" r={eye.r} fill={night} />
          </g>
        ))}
        <path d="M186 170h26M204 160l10 10-10 10" fill="none" stroke={red} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <Drop x={100} y={50} size={1.2} />
      </>
    ),
  },
  patternLaser: { viewBox: "0 0 400 290", label: "Square patterns of laser spots on the outer retina", content: <Retina><path d={[spotGrid(118, 56, 4, 12), spotGrid(196, 22, 4, 12), spotGrid(112, 200, 4, 12)].join("")} stroke="#fff" strokeWidth="8" strokeLinecap="round" /><path d={spotGrid(186, 222, 4, 12)} stroke={red} strokeWidth="9" strokeLinecap="round" /></Retina> },

  /* ---------- YAG and argon laser ---------- */
  yagHero: {
    viewBox: sideBox,
    label: "Drawing of an eye from the side with a laser beam aimed at the membrane behind the lens implant",
    content: <SideEye dark lens="implant"><path d="M84 176 250 200 84 224Z" fill="#FF5A60" opacity=".4" /><circle cx="252" cy="200" r="8" fill="#fff" /><path d="M252 180v-12M252 232v-12M266 190l10-8M266 210l10 8M272 200h12" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></SideEye>,
  },
  twoLasers: {
    viewBox: "0 0 560 400",
    label: "Side view of an eye. YAG laser works at the front, on the membrane behind the lens implant. Argon laser works at the back, on the retina",
    content: (
      <>
        <SideEye lens="implant">
          <path d="M40 176 252 200 40 224Z" fill={red} opacity=".3" />
          <circle cx="252" cy="200" r="8" fill={red} />
          <path d="M40 130 416 282" stroke="#17854B" strokeWidth="5" strokeDasharray="14 8" />
          <circle cx="412" cy="280" r="10" fill="#17854B" />
        </SideEye>
        <Labels lines="M252 210 272 352M418 290 446 326" items={[[4, 120, "Argon"], [4, 256, "YAG"], [262, 378, "Membrane", "middle"], [452, 346, "Retina"]]} />
      </>
    ),
  },
  capsuleCompare: {
    viewBox: "0 0 560 300",
    label: "The membrane behind a lens implant, cloudy before YAG laser and with a clear opening in the centre after it",
    content: (
      <>
        {[145, 415].map((x) => (
          <g key={x}>
            <circle cx={x} cy="128" r="110" fill={navy} />
            <circle cx={x} cy="128" r="92" fill="#C9CCDD" />
            <path d={`M${x - 62} 96q20-24 40-6t36-8 40 10M${x - 70} 140q22-16 40 2t40-4 52 4M${x - 50} 182q18-14 34 0t34-4 30 2`} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          </g>
        ))}
        <circle cx="415" cy="128" r="44" fill={night} stroke={red} strokeWidth="5" strokeDasharray="9 6" />
        <circle cx="400" cy="112" r="8" fill="#fff" />
        <g fill={navy} fontSize="25" fontWeight="700" textAnchor="middle">
          <text x="145" y="280">Cloudy</text>
          <text x="415" y="280">Clear opening</text>
        </g>
      </>
    ),
  },
  yagCapsule: { viewBox: sideBox, label: "YAG laser makes an opening in the membrane behind the lens implant", content: <SideEye lens="implant"><path d="M84 178 252 200 84 222Z" fill={red} opacity=".28" /><circle cx="253" cy="200" r="9" fill={red} /><path d="M268 188l12-8M268 212l12 8M274 200h14" stroke={red} strokeWidth="4" strokeLinecap="round" /></SideEye> },
  yagIris: { viewBox: sideBox, label: "YAG laser makes a tiny hole in the iris so fluid can pass", content: <SideEye><path d="M84 92 184 134" stroke={red} strokeWidth="5" strokeLinecap="round" /><circle cx="185" cy="137" r="9" fill="#fff" stroke={red} strokeWidth="4" /><path d="M214 128Q190 122 166 146M176 148l-12 0 1-12" fill="none" stroke="#1B78B8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></SideEye> },

  /* ---------- Glaucoma ---------- */
  glaucomaHero: {
    viewBox: sideBox,
    label: "Drawing of an eye from the side. Arrows show pressure on the optic nerve at the back",
    content: (
      <SideEye dark>
        <path d="M284 200H390M376 188l14 12-14 12M278 156 362 112M346 108l18 3-6 17M278 244 362 288M358 272l6 17-18 3" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M432 226l24 8-4 34-28-8z" fill="#FF5A60" />
      </SideEye>
    ),
  },
  glaucomaLabelled: {
    viewBox: "0 0 580 400",
    label: "Side view of an eye. Labels show the fluid, the drainage area where the iris meets the cornea, and the optic nerve",
    content: (
      <>
        <SideEye>
          <path d="M204 118Q214 150 176 200Q158 180 164 142M154 150l10-10 9 11" fill="none" stroke="#1B78B8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="172" cy="126" r="15" fill="none" stroke={red} strokeWidth="4" />
          <path d="M432 226l24 8-4 34-28-8z" fill={red} />
        </SideEye>
        <Labels lines="M104 70 160 116M98 304 170 210M478 284 500 316" items={[[8, 56, "Drainage area"], [64, 328, "Fluid"], [508, 340, "Optic nerve", "middle"]]} />
      </>
    ),
  },
  glaucomaView: {
    viewBox: "0 0 560 264",
    label: "The same street seen clearly and with the sides missing, as in advanced glaucoma",
    content: <TwoViews left="Healthy sight" right="Advanced glaucoma"><path fillRule="evenodd" d="M0 0h240v200H0zM120 62a48 48 0 1 0 .1 0z" fill={night} opacity=".55" /><path fillRule="evenodd" d="M0 0h240v200H0zM120 44a66 66 0 1 0 .1 0z" fill={night} opacity=".75" /></TwoViews>,
  },
  glaucomaDrops: {
    viewBox: "0 0 400 290",
    label: "An eye drop falls into an eye",
    content: <><FaceEye x={200} y={190} highlight /><Drop x={200} y={68} size={1.5} color="#1B78B8" /></>,
  },
  glaucomaLaser: { viewBox: sideBox, label: "A laser treats the drainage area where the iris meets the cornea", content: <SideEye><path d="M84 200 170 128" stroke={red} strokeWidth="6" strokeLinecap="round" /><path d="M166 116h.1M174 122h.1M164 130h.1M174 134h.1" stroke={red} strokeWidth="10" strokeLinecap="round" /><circle cx="170" cy="126" r="22" fill="none" stroke={red} strokeWidth="4" /></SideEye> },
  glaucomaSurgery: { viewBox: sideBox, label: "Surgery makes a new path for fluid to leave the eye", content: <SideEye><path d="M172 122Q178 80 226 62Q206 92 184 116Z" fill="#fff" stroke={navy} strokeWidth="4" strokeLinejoin="round" /><path d="M158 164Q160 128 196 88M184 90l14-4 0 15" fill="none" stroke="#1B78B8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></SideEye> },

  /* ---------- Squint and ptosis ---------- */
  squintHero: {
    viewBox: "0 0 420 260",
    label: "Drawing of two eyes. One looks straight ahead and the other turns inwards",
    content: <><FaceEye x={104} y={140} dark /><FaceEye x={316} y={140} look={-30} dark highlight /></>,
  },
  squintCompare: {
    viewBox: "0 0 860 250",
    label: "Two pairs of eyes. In the first pair both eyes look the same way. In the second pair one eye turns inwards",
    content: (
      <>
        <FaceEye x={100} y={126} />
        <FaceEye x={300} y={126} />
        <FaceEye x={560} y={126} />
        <FaceEye x={760} y={126} look={-30} highlight />
        <g fill={navy} fontSize="32" fontWeight="700" textAnchor="middle">
          <text x="200" y="230">Lined up</text>
          <text x="660" y="230">Squint</text>
        </g>
      </>
    ),
  },
  ptosisCompare: {
    viewBox: "0 0 420 230",
    label: "Two eyes. The upper eyelid of the second eye hangs low and covers part of the pupil",
    content: (
      <>
        <FaceEye x={104} y={124} />
        <FaceEye x={316} y={124} lid={42} highlight />
        <g fill={navy} fontSize="21" fontWeight="700" textAnchor="middle">
          <text x="104" y="212">Usual height</text>
          <text x="316" y="212">Drooping eyelid</text>
        </g>
      </>
    ),
  },
  muscleBefore: {
    viewBox: "0 0 400 290",
    label: "An eye from above with a muscle on each side. One muscle pulls more, so the eye turns",
    content: (
      <>
        <path d="M112 128Q104 200 132 268M288 128Q296 200 268 268" fill="none" stroke={red} strokeWidth="20" strokeLinecap="round" />
        <circle cx="200" cy="120" r="92" fill="#fff" stroke={navy} strokeWidth="4" />
        <g transform="rotate(-24 200 120)">
          <path d="M160 38Q200-2 240 38Q200 52 160 38Z" fill={haze} stroke={navy} strokeWidth="4" strokeLinejoin="round" />
          <path d="M172 44Q200 54 228 44" fill="none" stroke={navy} strokeWidth="9" />
        </g>
      </>
    ),
  },
  muscleMove: {
    viewBox: "0 0 400 290",
    label: "One muscle is attached further back on the eye with stitches",
    content: (
      <>
        <path d="M116 166Q112 214 132 268M288 128Q296 200 268 268" fill="none" stroke={red} strokeWidth="20" strokeLinecap="round" />
        <circle cx="200" cy="120" r="92" fill="#fff" stroke={navy} strokeWidth="4" />
        <g transform="rotate(-12 200 120)">
          <path d="M160 38Q200-2 240 38Q200 52 160 38Z" fill={haze} stroke={navy} strokeWidth="4" strokeLinejoin="round" />
          <path d="M172 44Q200 54 228 44" fill="none" stroke={navy} strokeWidth="9" />
        </g>
        <path d="M112 112Q108 134 116 152" fill="none" stroke={navy} strokeWidth="5" strokeDasharray="2 8" strokeLinecap="round" />
        <path d="M104 160l24 8M104 172l24 8" stroke={navy} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M76 108v44M66 140l10 14 10-14" fill="none" stroke={navy} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  musclesAligned: { viewBox: "0 0 400 290", label: "Both eyes now look the same way", content: <><g transform="translate(6 20) scale(.92)"><FaceEye x={104} /><FaceEye x={316} /></g><path d="M102 262V228M297 262V228M92 238l10-12 10 12M287 238l10-12 10 12" fill="none" stroke={red} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></> },

  /* ---------- Everyday pictures ---------- */
  eyeDrops: {
    viewBox: "0 0 400 260",
    label: "Drawing of an eye drop bottle beside its box",
    content: (
      <>
        {table}
        <rect x="206" y="84" width="104" height="138" rx="6" fill="#fff" stroke={navy} strokeWidth="5" />
        <path d="M206 132h104v44H206z" fill={red} />
        <path d="M222 154q36-30 72 0q-36 30-72 0z" fill="#fff" />
        <circle cx="258" cy="154" r="9" fill={navy} />
        <path d="M112 116h52q12 0 12 14v78q0 14-14 14h-48q-14 0-14-14v-78q0-14 12-14z" fill="#fff" stroke={navy} strokeWidth="5" />
        <path d="M100 150h76v40h-76z" fill={haze} />
        <path d="M118 84h40v32h-40zM128 84l6-32h8l6 32z" fill={navy} />
      </>
    ),
  },
  calendar: {
    viewBox: "0 0 400 260",
    label: "Drawing of a wall calendar with one day marked",
    content: (
      <>
        <rect width="400" height="260" fill={mist} />
        <rect x="96" y="44" width="208" height="180" rx="14" fill="#fff" stroke={navy} strokeWidth="5" />
        <path d="M96 58q0-14 14-14h180q14 0 14 14v32H96z" fill={navy} />
        <path d="M144 30v30M256 30v30" stroke={red} strokeWidth="10" strokeLinecap="round" />
        <path d={range(15).map((i) => `M${128 + (i % 5) * 36} ${122 + Math.floor(i / 5) * 36}h.1`).join("")} stroke={haze} strokeWidth="20" strokeLinecap="round" />
        <circle cx="236" cy="158" r="17" fill={red} />
        <path d="m228 158 6 7 11-13" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  noRubbing: {
    viewBox: "0 0 400 260",
    label: "Drawing of an eye with a crossed-out hand, meaning do not rub",
    content: (
      <>
        <rect width="400" height="260" fill={mist} />
        <path d="M34 142q76-84 152 0q-76 72-152 0z" fill="#fff" stroke={navy} strokeWidth="5" strokeLinejoin="round" />
        <circle cx="110" cy="138" r="31" fill={navy} />
        <circle cx="100" cy="127" r="7" fill="#fff" />
        <path d="M254 188q-30-28-34-44 6-10 18 2l12 12V94q0-10 9-10t9 10v-14q0-10 9-10t9 10v14-8q0-10 9-10t9 10v14q0-8 8-8t8 8v52q0 30-22 40z" fill="#fff" stroke={navy} strokeWidth="5" strokeLinejoin="round" />
        <circle cx="280" cy="136" r="82" fill="none" stroke={red} strokeWidth="11" />
        <path d="m222 78 116 116" stroke={red} strokeWidth="11" />
      </>
    ),
  },
  sugarCheck: {
    viewBox: "0 0 400 260",
    label: "Drawing of a blood sugar meter, a test strip and an apple",
    content: (
      <>
        {table}
        <rect x="84" y="60" width="104" height="158" rx="26" fill={navy} />
        <rect x="98" y="80" width="76" height="58" rx="8" fill="#fff" />
        <Drop x={136} y={110} size={0.95} />
        <circle cx="136" cy="176" r="15" fill={haze} />
        <path d="M126 34h20v26h-20z" fill="#fff" stroke={navy} strokeWidth="4" />
        <path d="M284 128q-52-28-60 28 0 58 40 64 12 2 20-4 8 6 20 4 40-6 40-64-8-56-60-28z" fill={red} />
        <path d="M284 128q-2-22 12-34" fill="none" stroke="#7A5638" strokeWidth="7" strokeLinecap="round" />
        <path d="M294 104q22-22 40-6-18 20-40 6z" fill="#3F8F5B" />
      </>
    ),
  },
  family: {
    viewBox: "0 0 400 260",
    label: "Drawing of a family of three",
    content: (
      <>
        {table}
        <path d="M66 236v-62q0-44 48-44t48 44v62z" fill={navy} />
        <circle cx="114" cy="92" r="32" fill="#E9B48C" />
        <path d="M80 92q0-40 34-40t34 40q-12-18-34-18T80 92z" fill={night} />
        <path d="M238 236v-58q0-44 48-44t48 44v58z" fill={red} />
        <circle cx="286" cy="98" r="30" fill="#E9B48C" />
        <path d="M286 58q-42 0-42 54 0 24 12 36 4-60 30-66 26 6 30 66 12-12 12-36 0-54-42-54z" fill={haze} stroke={navy} strokeWidth="3" />
        <path d="M168 240v-32q0-32 32-32t32 32v32z" fill="#fff" stroke={navy} strokeWidth="4" />
        <circle cx="200" cy="152" r="23" fill="#E9B48C" />
        <path d="M176 150q2-26 24-26t24 26q-10-12-24-12t-24 12z" fill={night} />
      </>
    ),
  },
  sunglasses: {
    viewBox: "0 0 400 260",
    label: "Drawing of sunglasses under a bright sun",
    content: (
      <>
        {table}
        <circle cx="318" cy="64" r="27" fill="#F7B21A" />
        <path d={range(8).map((i) => `M${point(318, 64, 38, i * 45)}L${point(318, 64, 50, i * 45)}`).join("")} stroke="#F7B21A" strokeWidth="6" strokeLinecap="round" />
        <path d="M84 138h96q4 66-46 66T84 138zM220 138h96q0 66-50 66t-46-66z" fill={night} stroke={navy} strokeWidth="6" strokeLinejoin="round" />
        <path d="M180 144q20-12 40 0M84 142l-30-18M316 142l30-18" fill="none" stroke={navy} strokeWidth="8" strokeLinecap="round" />
        <path d="M106 154l-6 18M242 154l-6 18" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" />
      </>
    ),
  },
  headRest: {
    viewBox: "0 0 400 260",
    label: "Drawing of a person resting with the head on one side on a pillow",
    content: (
      <>
        {table}
        <path d="M44 168q0-22 24-20h112q26-2 24 20v14q0 20-24 20H68q-24 0-24-20z" fill="#fff" stroke={navy} strokeWidth="5" />
        <path d="M176 204q8-62 82-62 88 0 118 62z" fill={red} />
        <circle cx="136" cy="118" r="38" fill="#E9B48C" />
        <path d="M98 124q-6-48 38-48 36 0 40 34-22-14-44-8t-34 22z" fill={night} />
        <path d="M130 124q8 6 16 0" fill="none" stroke={night} strokeWidth="4" strokeLinecap="round" />
        <path d="M0 200h400" stroke={navy} strokeWidth="5" />
      </>
    ),
  },
  noFlying: {
    viewBox: "0 0 400 260",
    label: "Drawing of a crossed-out aeroplane",
    content: (
      <>
        <rect width="400" height="260" fill={mist} />
        <path d="M30 210q10-26 38-18 16-26 44-6 28-4 26 24zM290 78q8-20 30-14 14-20 36-4 22-2 20 18z" fill="#fff" />
        <g transform="translate(200 130) rotate(-20)">
          <path d="M-84 6q0-16 24-16H52q34 2 40 16-6 12-40 12h-112q-24 0-24-12z" fill="#fff" stroke={navy} strokeWidth="5" strokeLinejoin="round" />
          <path d="M-10 4h36L-20 62h-22zM-82-4l-18-34h18l28 30zM-8-10h28L-14-46h-16z" fill={navy} />
        </g>
        <circle cx="200" cy="130" r="108" fill="none" stroke={red} strokeWidth="12" />
        <path d="m124 54 152 152" stroke={red} strokeWidth="12" />
      </>
    ),
  },
} satisfies Record<string, Drawing>;
