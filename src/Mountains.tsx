// The background. Shapes at the top of the list are the farthest away
function Mountains() {
  return (
    <svg
      className="mountains"
      viewBox="0 0 600 300"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      {/* sun */}
      <circle cx="440" cy="90" r="34" fill="#fff6d8" />

      {/* far mountains, then the snow on top */}
      <path d="M0 210 L90 110 L170 190 L250 80 L350 200 L430 130 L520 200 L600 120 V300 H0 Z" fill="#6fb3bd" />
      <path d="M250 80 L218 124 L236 134 L250 120 L266 136 L286 123 Z" fill="white" />

      {/* near mountains */}
      <path d="M0 250 L110 170 L200 240 L310 190 L420 245 L510 185 L600 250 V300 H0 Z" fill="#35808f" />

      {/* the rock where the condor stands */}
      <path d="M170 262 Q300 236 430 262 L400 300 H200 Z" fill="#7d5a4a" />
      <path d="M170 262 Q300 236 430 262 Q300 284 170 262 Z" fill="#b58a68" />
    </svg>
  );
}

export default Mountains;
