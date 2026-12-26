import Mountains from "./Mountains";


// The information this component needs: a number from 0 to 1
type CondorProps = {
  steps: number;
};

// Two eyes. x is the distance from the center, r is the size
function Eyes({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={120 - x} cy={y} r={r} fill="#17151d" />
      <circle cx={120 + x} cy={y} r={r} fill="#17151d" />
      <circle cx={122 - x} cy={y - 2} r={r / 3} fill="white" />
      <circle cx={122 + x} cy={y - 2} r={r / 3} fill="white" />
    </g>
  );
}

// The fluffy collar around the neck
function Collar({ y, color }: { y: number; color: string }) {
  return (
    <g fill={color}>
      <circle cx="90" cy={y - 8} r="13" />
      <circle cx="105" cy={y - 2} r="13" />
      <circle cx="120" cy={y} r="13" />
      <circle cx="135" cy={y - 2} r="13" />
      <circle cx="150" cy={y - 8} r="13" />
    </g>
  );
}

// The red head of an adult condor
function AdultHead() {
  return (
    <g>
      <path d="M108 44 q2 -20 12 -16 q10 -4 12 16 z" fill="#a8443f" />
      <circle cx="120" cy="66" r="29" fill="#d97a6c" />
      <Eyes x={13} y={64} r={5.5} />
      <path d="M110 72 q10 -7 20 0 q0 13 -9 20 z" fill="#fff1d6" />
    </g>
  );
}

function Feet() {
  return (
    <path
      d="M102 204 v16 m-9 0 h18 M138 204 v16 m-9 0 h18"
      stroke="#c9875a"
      strokeWidth="6"
      strokeLinecap="round"
    />
  );
}

function Egg() {
  return (
    <g>
      <ellipse cx="120" cy="160" rx="47" ry="60" fill="#fbeed3" />
      <circle cx="104" cy="136" r="7" fill="#c79a6b" />
      <circle cx="133" cy="158" r="9" fill="#c79a6b" />
      <circle cx="100" cy="178" r="6" fill="#c79a6b" />
    </g>
  );
}

function Hatchling() {
  return (
    <g>
      <circle cx="120" cy="142" r="47" fill="#a09ba8" />
      <Eyes x={17} y={134} r={8} />
      <path d="M110 146 h20 l-10 14 z" fill="#e9a04c" />
      {/* the broken shell */}
      <path
        d="M68 164 l13 -12 l13 13 l13 -13 l13 13 l13 -13 l13 13 l13 -13 l13 12 a52 56 0 0 1 -104 0 z"
        fill="#fbeed3"
      />
    </g>
  );
}

function Fledgling() {
  return (
    <g>
      <Feet />
      <ellipse cx="120" cy="158" rx="46" ry="52" fill="#6e6676" />
      <ellipse cx="120" cy="168" rx="28" ry="36" fill="#938b9b" />
      <path d="M78 132 q-26 34 -6 62 q16 -20 16 -50 z" fill="#514a5a" />
      <path d="M162 132 q26 34 6 62 q-16 -20 -16 -50 z" fill="#514a5a" />
      <Collar y={120} color="#cfc9d2" />
      <circle cx="120" cy="86" r="32" fill="#a09ba8" />
      <Eyes x={14} y={84} r={7} />
      <path d="M110 95 q10 -7 20 0 q-2 12 -10 18 z" fill="#e9a04c" />
    </g>
  );
}

function YoungCondor() {
  return (
    <g>
      <Feet />
      <ellipse cx="120" cy="152" rx="52" ry="58" fill="#2b2833" />
      <path d="M74 116 q-34 44 -8 88 q26 -26 26 -76 z" fill="#17151d" />
      <path d="M166 116 q34 44 8 88 q-26 -26 -26 -76 z" fill="#17151d" />
      <path d="M66 150 q-6 22 0 38 q14 -16 18 -40 z" fill="white" />
      <path d="M174 150 q6 22 0 38 q-14 -16 -18 -40 z" fill="white" />
      <Collar y={102} color="white" />
      <AdultHead />
    </g>
  );
}

function SoaringCondor() {
  return (
    <g>
      {/* black wings, then the white part on top */}
      <path d="M100 118 C60 66 0 66 -54 92 l22 6 l-20 14 l28 2 l-14 16 l30 -4 l-8 16 l34 -12 q40 26 82 10 z" fill="#17151d" />
      <path d="M140 118 C180 66 240 66 294 92 l-22 6 l20 14 l-28 2 l14 16 l-30 -4 l8 16 l-34 -12 q-40 26 -82 10 z" fill="#17151d" />
      <path d="M84 116 C52 90 24 88 -2 98 q42 6 82 32 z" fill="white" />
      <path d="M156 116 C188 90 216 88 242 98 q-42 6 -82 32 z" fill="white" />
      <path d="M96 168 l-10 46 l20 -10 l14 16 l14 -16 l20 10 l-10 -46 z" fill="#17151d" />
      <ellipse cx="120" cy="144" rx="34" ry="44" fill="#2b2833" />
      <Collar y={102} color="white" />
      <AdultHead />
    </g>
  );
}


const STEPS_TO_FLY = 100;

// Chooses which drawing to show, and how it moves
function getStage(steps: number) {
  if (steps >= STEPS_TO_FLY) return { name: "Soaring condor ", art: <SoaringCondor />, move: "soar" };
  if (steps >= 65 ) return { name: "Young condor", art: <YoungCondor />, move: "hop" };
  if (steps >= 30) return { name: "Fledgling", art: <Fledgling />, move: "hop" };
  if (steps > 0) return { name: "Hatchling", art: <Hatchling />, move: "hop" };
  return { name: "Egg", art: <Egg />, move: "rock" };
}

function Condor({ steps }: CondorProps) {
  const stage = getStage(steps);

  return (
    <div className="condor">

      <div className="scene">
        <Mountains />
        <svg
        key={steps}               // new key = new drawing, so the hop replays
        className={`bird ${stage.move}`}    // picks the CSS animation
        viewBox="-60 0 360 226"
        role="img"
        aria-label={stage.name}
        >
          {stage.art}
        </svg>
      </div>
      <h2>{stage.name}</h2>
      <p>
        {steps >= STEPS_TO_FLY
          ? `${steps} steps. Look at it go!`
          : `${steps} of ${STEPS_TO_FLY} steps to fly`}
      </p>
    </div>
  );
}

export default Condor;
