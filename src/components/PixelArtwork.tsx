import React from 'react';

// Pixel Leaf Icon (Habit App)
export const PixelLeafIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <rect x="14" y="4" width="4" height="4" fill="#a3e635" />
    <rect x="10" y="8" width="4" height="4" fill="#84cc16" />
    <rect x="14" y="8" width="8" height="4" fill="#a3e635" />
    <rect x="6" y="12" width="4" height="4" fill="#65a30d" />
    <rect x="10" y="12" width="12" height="4" fill="#84cc16" />
    <rect x="22" y="12" width="4" height="4" fill="#4ade80" />
    <rect x="6" y="16" width="4" height="4" fill="#4d7c0f" />
    <rect x="10" y="16" width="16" height="4" fill="#65a30d" />
    <rect x="26" y="16" width="2" height="4" fill="#86efac" />
    <rect x="8" y="20" width="4" height="4" fill="#3f6212" />
    <rect x="12" y="20" width="12" height="4" fill="#4d7c0f" />
    <rect x="12" y="24" width="8" height="4" fill="#365314" />
    {/* Stem */}
    <rect x="14" y="26" width="4" height="6" fill="#84cc16" opacity="0.9" />
    {/* Central Vein */}
    <rect x="15" y="6" width="2" height="18" fill="#d9f99d" />
    <rect x="11" y="14" width="4" height="2" fill="#d9f99d" />
    <rect x="17" y="12" width="5" height="2" fill="#d9f99d" />
    <rect x="17" y="18" width="5" height="2" fill="#d9f99d" />
  </svg>
);

// Pixel Book Icon (LMS Platform)
export const PixelBookIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    {/* Spine & outer pages */}
    <rect x="4" y="8" width="11" height="16" fill="#fef08a" />
    <rect x="17" y="8" width="11" height="16" fill="#fef08a" />
    <rect x="14" y="7" width="4" height="18" fill="#ca8a04" />
    {/* Page borders / Bookmark */}
    <rect x="4" y="6" width="11" height="2" fill="#eab308" />
    <rect x="17" y="6" width="11" height="2" fill="#eab308" />
    <rect x="2" y="8" width="2" height="16" fill="#ca8a04" />
    <rect x="28" y="8" width="2" height="16" fill="#ca8a04" />
    <rect x="4" y="24" width="11" height="2" fill="#ca8a04" />
    <rect x="17" y="24" width="11" height="2" fill="#ca8a04" />
    {/* Text lines */}
    <rect x="6" y="10" width="7" height="2" fill="#854d0e" />
    <rect x="6" y="14" width="7" height="2" fill="#854d0e" />
    <rect x="6" y="18" width="5" height="2" fill="#854d0e" />
    <rect x="19" y="10" width="7" height="2" fill="#854d0e" />
    <rect x="19" y="14" width="7" height="2" fill="#854d0e" />
    <rect x="19" y="18" width="6" height="2" fill="#854d0e" />
    {/* Glow bookmark ribbon */}
    <rect x="15" y="5" width="2" height="22" fill="#84cc16" />
  </svg>
);

// Pixel AI Frame Icon
export const PixelAIIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    {/* Frame corners */}
    <rect x="4" y="4" width="24" height="24" fill="#0f2918" stroke="#84cc16" strokeWidth="2" />
    {/* Pin connectors */}
    <rect x="2" y="8" width="2" height="2" fill="#84cc16" />
    <rect x="2" y="14" width="2" height="2" fill="#84cc16" />
    <rect x="2" y="20" width="2" height="2" fill="#84cc16" />
    <rect x="28" y="8" width="2" height="2" fill="#84cc16" />
    <rect x="28" y="14" width="2" height="2" fill="#84cc16" />
    <rect x="28" y="20" width="2" height="2" fill="#84cc16" />
    <rect x="8" y="2" width="2" height="2" fill="#84cc16" />
    <rect x="14" y="2" width="2" height="2" fill="#84cc16" />
    <rect x="20" y="2" width="2" height="2" fill="#84cc16" />
    <rect x="8" y="28" width="2" height="2" fill="#84cc16" />
    <rect x="14" y="28" width="2" height="2" fill="#84cc16" />
    <rect x="20" y="28" width="2" height="2" fill="#84cc16" />
    {/* 'A' */}
    <rect x="8" y="10" width="6" height="2" fill="#4ade80" />
    <rect x="8" y="12" width="2" height="10" fill="#4ade80" />
    <rect x="12" y="12" width="2" height="10" fill="#4ade80" />
    <rect x="8" y="15" width="6" height="2" fill="#4ade80" />
    {/* 'I' */}
    <rect x="17" y="10" width="6" height="2" fill="#4ade80" />
    <rect x="19" y="12" width="2" height="8" fill="#4ade80" />
    <rect x="17" y="20" width="6" height="2" fill="#4ade80" />
  </svg>
);

// Pixel Radio Icon (Fishers Radio)
export const PixelRadioIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    {/* Antenna & Center Tower */}
    <rect x="15" y="6" width="2" height="18" fill="#eab308" />
    <rect x="14" y="4" width="4" height="2" fill="#fef08a" />
    {/* Wave Arc 1 (Inner) */}
    <rect x="10" y="10" width="2" height="6" fill="#84cc16" />
    <rect x="11" y="8" width="2" height="2" fill="#84cc16" />
    <rect x="11" y="16" width="2" height="2" fill="#84cc16" />
    <rect x="20" y="10" width="2" height="6" fill="#84cc16" />
    <rect x="19" y="8" width="2" height="2" fill="#84cc16" />
    <rect x="19" y="16" width="2" height="2" fill="#84cc16" />
    {/* Wave Arc 2 (Outer) */}
    <rect x="6" y="8" width="2" height="10" fill="#4ade80" opacity="0.8" />
    <rect x="7" y="6" width="2" height="2" fill="#4ade80" opacity="0.8" />
    <rect x="7" y="18" width="2" height="2" fill="#4ade80" opacity="0.8" />
    <rect x="24" y="8" width="2" height="10" fill="#4ade80" opacity="0.8" />
    <rect x="23" y="6" width="2" height="2" fill="#4ade80" opacity="0.8" />
    <rect x="23" y="18" width="2" height="2" fill="#4ade80" opacity="0.8" />
    {/* Base stand */}
    <rect x="12" y="24" width="8" height="2" fill="#ca8a04" />
    <rect x="10" y="26" width="12" height="2" fill="#a16207" />
  </svg>
);

// Pixel White Label 3D Box Icon
export const PixelCubeIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    {/* Isometric Cube Top Face */}
    <polygon points="16,4 26,9 16,14 6,9" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
    {/* Cube Left Face */}
    <polygon points="6,9 16,14 16,26 6,21" fill="#84cc16" stroke="#4d7c0f" strokeWidth="1" />
    {/* Cube Right Face */}
    <polygon points="16,14 26,9 26,21 16,26" fill="#4ade80" stroke="#16a34a" strokeWidth="1" />
    {/* Inner detail dots */}
    <rect x="14" y="8" width="4" height="2" fill="#fffbeb" />
    <rect x="10" y="16" width="2" height="4" fill="#365314" />
    <rect x="20" y="16" width="2" height="4" fill="#15803d" />
  </svg>
);

// Kerala Silhouette Pixel Map Overlay
export const KeralaPixelMapArt: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative ${className} select-none pointer-events-none`}>
      <svg
        viewBox="0 0 240 380"
        className="w-full h-auto drop-shadow-[0_0_25px_rgba(74,222,128,0.45)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="crispEdges"
      >
        <defs>
          <radialGradient id="keralaGlow" cx="60%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#16a34a" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#052e16" stopOpacity="0.0" />
          </radialGradient>
          <filter id="pixelGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Pixel Map Outline representing Kerala's lush coastal strip */}
        <g filter="url(#pixelGlow)">
          {/* North Kerala (Kasaragod, Kannur, Wayanad) */}
          <rect x="68" y="24" width="8" height="8" fill="#86efac" />
          <rect x="76" y="24" width="8" height="8" fill="#4ade80" />
          <rect x="64" y="32" width="8" height="8" fill="#4ade80" />
          <rect x="72" y="32" width="12" height="8" fill="#86efac" />
          <rect x="84" y="32" width="10" height="8" fill="#22c55e" />
          <rect x="60" y="40" width="10" height="8" fill="#4ade80" />
          <rect x="70" y="40" width="18" height="8" fill="#86efac" />
          <rect x="88" y="40" width="12" height="8" fill="#16a34a" />
          <rect x="56" y="48" width="12" height="8" fill="#22c55e" />
          <rect x="68" y="48" width="20" height="8" fill="#4ade80" />
          <rect x="88" y="48" width="16" height="8" fill="#15803d" />

          {/* Kozhikode & Malappuram */}
          <rect x="64" y="56" width="12" height="8" fill="#4ade80" />
          <rect x="76" y="56" width="24" height="8" fill="#86efac" />
          <rect x="100" y="56" width="12" height="8" fill="#22c55e" />
          <rect x="72" y="64" width="16" height="8" fill="#4ade80" />
          <rect x="88" y="64" width="24" height="8" fill="#86efac" />
          <rect x="112" y="64" width="10" height="8" fill="#16a34a" />
          <rect x="80" y="72" width="18" height="8" fill="#22c55e" />
          <rect x="98" y="72" width="26" height="8" fill="#4ade80" />
          <rect x="124" y="72" width="8" height="8" fill="#15803d" />

          {/* Palakkad Gap & Thrissur */}
          <rect x="88" y="80" width="16" height="8" fill="#4ade80" />
          <rect x="104" y="80" width="28" height="8" fill="#86efac" />
          <rect x="132" y="80" width="16" height="8" fill="#22c55e" />
          <rect x="94" y="88" width="20" height="8" fill="#4ade80" />
          <rect x="114" y="88" width="30" height="8" fill="#86efac" />
          <rect x="144" y="88" width="12" height="8" fill="#16a34a" />
          <rect x="100" y="96" width="24" height="8" fill="#22c55e" />
          <rect x="124" y="96" width="28" height="8" fill="#4ade80" />
          <rect x="152" y="96" width="10" height="8" fill="#15803d" />

          {/* Ernakulam / Kochi (Glowing hub) */}
          <rect x="108" y="104" width="24" height="8" fill="#86efac" />
          <rect x="132" y="104" width="24" height="8" fill="#facc15" />
          <rect x="156" y="104" width="14" height="8" fill="#4ade80" />
          <rect x="114" y="112" width="22" height="8" fill="#4ade80" />
          <rect x="136" y="112" width="26" height="8" fill="#fef08a" />
          <rect x="162" y="112" width="14" height="8" fill="#22c55e" />
          <rect x="120" y="120" width="24" height="8" fill="#22c55e" />
          <rect x="144" y="120" width="24" height="8" fill="#86efac" />
          <rect x="168" y="120" width="14" height="8" fill="#16a34a" />

          {/* Idukki & Kottayam */}
          <rect x="128" y="128" width="22" height="8" fill="#4ade80" />
          <rect x="150" y="128" width="28" height="8" fill="#86efac" />
          <rect x="178" y="128" width="12" height="8" fill="#15803d" />
          <rect x="134" y="136" width="24" height="8" fill="#22c55e" />
          <rect x="158" y="136" width="26" height="8" fill="#4ade80" />
          <rect x="184" y="136" width="10" height="8" fill="#16a34a" />
          <rect x="140" y="144" width="24" height="8" fill="#4ade80" />
          <rect x="164" y="144" width="24" height="8" fill="#86efac" />
          <rect x="188" y="144" width="8" height="8" fill="#15803d" />

          {/* Alappuzha & Pathanamthitta */}
          <rect x="146" y="152" width="22" height="8" fill="#86efac" />
          <rect x="168" y="152" width="26" height="8" fill="#4ade80" />
          <rect x="194" y="152" width="8" height="8" fill="#16a34a" />
          <rect x="152" y="160" width="24" height="8" fill="#4ade80" />
          <rect x="176" y="160" width="22" height="8" fill="#86efac" />
          <rect x="198" y="160" width="8" height="8" fill="#15803d" />
          <rect x="158" y="168" width="24" height="8" fill="#22c55e" />
          <rect x="182" y="168" width="22" height="8" fill="#4ade80" />
          <rect x="204" y="168" width="6" height="8" fill="#16a34a" />

          {/* Kollam & Thiruvananthapuram */}
          <rect x="164" y="176" width="24" height="8" fill="#4ade80" />
          <rect x="188" y="176" width="20" height="8" fill="#86efac" />
          <rect x="208" y="176" width="8" height="8" fill="#15803d" />
          <rect x="172" y="184" width="22" height="8" fill="#86efac" />
          <rect x="194" y="184" width="18" height="8" fill="#facc15" />
          <rect x="212" y="184" width="6" height="8" fill="#16a34a" />
          <rect x="178" y="192" width="22" height="8" fill="#4ade80" />
          <rect x="200" y="192" width="16" height="8" fill="#86efac" />
          <rect x="184" y="200" width="20" height="8" fill="#22c55e" />
          <rect x="204" y="200" width="12" height="8" fill="#4ade80" />
          <rect x="190" y="208" width="16" height="8" fill="#4ade80" />
          <rect x="206" y="208" width="8" height="8" fill="#86efac" />
          <rect x="196" y="216" width="12" height="8" fill="#22c55e" />
          <rect x="202" y="224" width="8" height="8" fill="#15803d" />
        </g>

        {/* Glowing Node coordinates */}
        {/* Kochi Pin */}
        <circle cx="140" cy="112" r="3" fill="#fef08a" />
        <circle cx="140" cy="112" r="6" stroke="#facc15" strokeWidth="1" opacity="0.7" className="animate-ping" />
        {/* Trivandrum Pin */}
        <circle cx="198" cy="188" r="3" fill="#fef08a" />
        {/* Kozhikode Pin */}
        <circle cx="82" cy="60" r="3" fill="#fef08a" />
      </svg>
    </div>
  );
};

// Kerala Houseboat (Kettuvallam) Pixel Art Component
export const KeralaHouseboatPixelArt: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative ${className}`}>
    <svg viewBox="0 0 280 140" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
      {/* Houseboat Curved Thatched Roof */}
      <path d="M40,70 Q140,25 240,70 L235,76 Q140,35 45,76 Z" fill="#854d0e" />
      <path d="M48,66 Q140,30 232,66 L228,72 Q140,38 52,72 Z" fill="#a16207" />
      <path d="M60,60 Q140,36 220,60 L216,64 Q140,42 64,64 Z" fill="#ca8a04" />
      
      {/* Wooden Cabin Body */}
      <rect x="55" y="70" width="170" height="22" fill="#451a03" />
      <rect x="52" y="68" width="176" height="3" fill="#78350f" />
      
      {/* Warm Glowing Windows (Lanterns) */}
      <rect x="68" y="74" width="12" height="12" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
      <rect x="72" y="77" width="4" height="6" fill="#ffffff" />
      <rect x="92" y="74" width="14" height="12" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
      <rect x="96" y="77" width="6" height="6" fill="#ffffff" />
      <rect x="118" y="74" width="14" height="12" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
      <rect x="122" y="77" width="6" height="6" fill="#ffffff" />
      <rect x="144" y="74" width="14" height="12" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
      <rect x="148" y="77" width="6" height="6" fill="#ffffff" />
      <rect x="170" y="74" width="14" height="12" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
      <rect x="174" y="77" width="6" height="6" fill="#ffffff" />
      <rect x="196" y="74" width="12" height="12" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
      <rect x="200" y="77" width="4" height="6" fill="#ffffff" />
      
      {/* Curved Hull Bottom (Anjili wood boat) */}
      <path d="M20,88 C35,104 245,104 260,88 L252,94 C235,108 45,108 28,94 Z" fill="#290f03" />
      <path d="M30,86 C50,96 230,96 250,86 L246,90 C226,100 54,100 34,90 Z" fill="#451a03" />
      
      {/* Prow & Stern details */}
      <rect x="18" y="84" width="6" height="4" fill="#a16207" />
      <rect x="256" y="84" width="6" height="4" fill="#a16207" />
      
      {/* Water Reflection Ripples */}
      <g opacity="0.6">
        <rect x="65" y="108" width="20" height="2" fill="#fef08a" opacity="0.8" />
        <rect x="90" y="112" width="40" height="2" fill="#fde047" opacity="0.7" />
        <rect x="140" y="110" width="45" height="2" fill="#fde047" opacity="0.7" />
        <rect x="190" y="114" width="25" height="2" fill="#fef08a" opacity="0.8" />
        <rect x="40" y="116" width="190" height="2" fill="#22c55e" opacity="0.4" />
        <rect x="60" y="122" width="150" height="2" fill="#16a34a" opacity="0.3" />
        <rect x="80" y="128" width="110" height="2" fill="#14532d" opacity="0.2" />
      </g>
    </svg>
  </div>
);

// Leaf Circuit Art (From Our Land To The World)
export const LeafCircuitPixelArt: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative ${className}`}>
    <svg viewBox="0 0 360 260" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
      {/* Background Kerala Temple Silhouettes & Palm Grove */}
      <g opacity="0.45">
        {/* Palm silhouettes */}
        <path d="M40,160 Q55,120 50,80" stroke="#064e3b" strokeWidth="4" fill="none" />
        <path d="M50,80 Q20,60 10,85" stroke="#064e3b" strokeWidth="2" fill="none" />
        <path d="M50,80 Q60,50 80,65" stroke="#064e3b" strokeWidth="2" fill="none" />
        <path d="M50,80 Q70,75 85,95" stroke="#064e3b" strokeWidth="2" fill="none" />

        {/* Temple Gopuram Silhouette on the Right */}
        <polygon points="310,180 325,120 340,180" fill="#042f2e" />
        <polygon points="315,120 325,90 335,120" fill="#064e3b" />
        <rect x="323" y="85" width="4" height="6" fill="#ca8a04" />
        <rect x="300" y="170" width="50" height="15" fill="#022c22" />
      </g>

      {/* Main Pixelated Emerald Leaf */}
      <g filter="drop-shadow(0 0 12px rgba(74, 222, 128, 0.45))">
        {/* Leaf Outer Shape */}
        <path
          d="M180,30 C230,50 250,110 200,150 C180,165 170,170 160,170 C150,170 140,165 120,150 C70,110 90,50 140,30 Z"
          fill="#15803d"
          stroke="#4ade80"
          strokeWidth="2"
        />
        <path
          d="M175,38 C215,55 235,105 195,140 C175,152 168,155 160,155 C152,155 145,152 125,140 C85,105 105,55 145,38 Z"
          fill="#16a34a"
        />
        {/* Inner high-contrast leaf shades */}
        <path
          d="M170,48 C200,62 215,100 185,130 C170,140 165,142 160,142 C155,142 150,140 135,130 C105,100 120,62 150,48 Z"
          fill="#22c55e"
        />
        {/* Central Glowing Stem / Midrib */}
        <line x1="160" y1="35" x2="160" y2="165" stroke="#fef08a" strokeWidth="3" />
        {/* Leaf Veins */}
        <line x1="160" y1="60" x2="190" y2="75" stroke="#d9f99d" strokeWidth="1.5" />
        <line x1="160" y1="60" x2="130" y2="75" stroke="#d9f99d" strokeWidth="1.5" />
        <line x1="160" y1="90" x2="200" y2="105" stroke="#d9f99d" strokeWidth="1.5" />
        <line x1="160" y1="90" x2="120" y2="105" stroke="#d9f99d" strokeWidth="1.5" />
        <line x1="160" y1="120" x2="185" y2="135" stroke="#d9f99d" strokeWidth="1.5" />
        <line x1="160" y1="120" x2="135" y2="135" stroke="#d9f99d" strokeWidth="1.5" />
      </g>

      {/* Glowing Circuit Roots Extending Downwards */}
      <g stroke="#84cc16" strokeWidth="2" fill="none">
        {/* Root 1 (Center) */}
        <path d="M160,170 L160,200 L175,215 L175,245" />
        <circle cx="175" cy="245" r="3" fill="#facc15" />

        {/* Root 2 (Left branch) */}
        <path d="M155,170 L140,190 L110,190 L95,220 L70,220 L60,240" />
        <circle cx="60" cy="240" r="3" fill="#4ade80" />
        <circle cx="110" cy="190" r="2.5" fill="#facc15" />

        {/* Root 3 (Inner Left) */}
        <path d="M158,170 L145,205 L130,220 L130,250" />
        <circle cx="130" cy="250" r="3" fill="#86efac" />

        {/* Root 4 (Right branch) */}
        <path d="M165,170 L185,190 L220,190 L240,225 L270,225 L280,245" />
        <circle cx="280" cy="245" r="3" fill="#4ade80" />
        <circle cx="220" cy="190" r="2.5" fill="#facc15" />

        {/* Root 5 (Inner Right) */}
        <path d="M162,170 L180,205 L200,220 L200,250" />
        <circle cx="200" cy="250" r="3" fill="#86efac" />
      </g>

      {/* Floating Circuit Data Nodes */}
      <rect x="100" y="215" width="4" height="4" fill="#a3e635" className="animate-pulse" />
      <rect x="230" y="210" width="4" height="4" fill="#facc15" className="animate-pulse" />
      <rect x="150" y="235" width="4" height="4" fill="#4ade80" />
      <rect x="185" y="225" width="4" height="4" fill="#a3e635" />
    </svg>
  </div>
);

// Fishers Radio Ocean & Antenna Wave Scene
export const FishersRadioArt: React.FC<{ className?: string; isBroadcasting?: boolean }> = ({ className = "", isBroadcasting = true }) => (
  <div className={`relative ${className} overflow-hidden`}>
    <svg viewBox="0 0 380 200" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Sky & Horizon Gradient */}
      <rect width="380" height="200" fill="#041209" />
      <rect y="120" width="380" height="80" fill="#021c10" />

      {/* Traditional Wooden Fishing Boat */}
      <g transform="translate(140, 95)">
        {/* Boat Hull */}
        <path d="M-50,25 C-30,40 50,40 70,25 L65,22 C45,34 -25,34 -45,22 Z" fill="#78350f" stroke="#451a03" strokeWidth="1" />
        {/* Fisherman Silhouette */}
        <circle cx="25" cy="12" r="3" fill="#fef08a" />
        <path d="M22,15 L28,15 L26,24 L24,24 Z" fill="#ca8a04" />
        {/* Radio Mast Antenna */}
        <line x1="20" y1="24" x2="20" y2="-20" stroke="#facc15" strokeWidth="2" />
        <circle cx="20" cy="-20" r="3" fill="#fef08a" />
        {/* Sail/Net silhouette */}
        <polygon points="-40,24 -15,-5 -10,24" fill="#b45309" opacity="0.6" />
      </g>

      {/* Concentric Glowing Radio Waves */}
      <g transform="translate(160, 75)" className={isBroadcasting ? "animate-pulse" : ""}>
        <circle cx="0" cy="0" r="15" stroke="#facc15" strokeWidth="1.5" fill="none" strokeDasharray="3 3" opacity="0.9" />
        <circle cx="0" cy="0" r="30" stroke="#84cc16" strokeWidth="1.5" fill="none" strokeDasharray="4 4" opacity="0.75" />
        <circle cx="0" cy="0" r="48" stroke="#4ade80" strokeWidth="1.5" fill="none" strokeDasharray="5 5" opacity="0.6" />
        <circle cx="0" cy="0" r="70" stroke="#86efac" strokeWidth="1" fill="none" strokeDasharray="6 6" opacity="0.4" />
        <circle cx="0" cy="0" r="95" stroke="#a7f3d0" strokeWidth="1" fill="none" strokeDasharray="8 8" opacity="0.25" />
      </g>

      {/* Ocean Wave lines */}
      <path d="M0,140 Q40,135 80,140 T160,140 T240,140 T320,140 T380,140" stroke="#15803d" strokeWidth="1.5" fill="none" opacity="0.7" />
      <path d="M20,155 Q60,150 100,155 T180,155 T260,155 T340,155 T380,155" stroke="#16a34a" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M0,175 Q50,170 100,175 T200,175 T300,175 T380,175" stroke="#22c55e" strokeWidth="1" fill="none" opacity="0.3" />
    </svg>
  </div>
);

// Kathakali Pixel Art Mask
export const KathakaliPixelArt: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    {/* Kirita (Golden Crown) Top Layers */}
    <rect x="28" y="2" width="8" height="4" fill="#facc15" />
    <rect x="24" y="6" width="16" height="4" fill="#eab308" />
    <rect x="20" y="10" width="24" height="4" fill="#ca8a04" />
    <rect x="16" y="14" width="32" height="4" fill="#facc15" />
    <rect x="12" y="18" width="40" height="4" fill="#eab308" />
    <rect x="8" y="22" width="48" height="4" fill="#a16207" />

    {/* Crown Jewels (Ruby/Emerald inlays) */}
    <rect x="30" y="4" width="4" height="2" fill="#ef4444" />
    <rect x="22" y="12" width="4" height="2" fill="#22c55e" />
    <rect x="38" y="12" width="4" height="2" fill="#22c55e" />
    <rect x="18" y="20" width="4" height="2" fill="#ef4444" />
    <rect x="42" y="20" width="4" height="2" fill="#ef4444" />

    {/* Forehead Golden Band & Mark */}
    <rect x="16" y="26" width="32" height="4" fill="#fde047" />
    <rect x="30" y="24" width="4" height="8" fill="#ef4444" />

    {/* Green Face (Paccha Vesham) */}
    <rect x="16" y="30" width="32" height="20" fill="#22c55e" />
    <rect x="18" y="32" width="28" height="18" fill="#16a34a" />

    {/* Eyes with Dramatic Kohl/Eyeliner */}
    <rect x="20" y="34" width="8" height="4" fill="#000000" />
    <rect x="22" y="35" width="4" height="2" fill="#ffffff" />
    <rect x="36" y="34" width="8" height="4" fill="#000000" />
    <rect x="38" y="35" width="4" height="2" fill="#ffffff" />

    {/* Red Lips & Smile */}
    <rect x="26" y="44" width="12" height="3" fill="#dc2626" />
    <rect x="28" y="45" width="8" height="1" fill="#fca5a5" />

    {/* White Chutti (Beard/Edge contour) */}
    <rect x="12" y="30" width="4" height="18" fill="#f8fafc" />
    <rect x="48" y="30" width="4" height="18" fill="#f8fafc" />
    <rect x="14" y="48" width="8" height="4" fill="#f8fafc" />
    <rect x="42" y="48" width="8" height="4" fill="#f8fafc" />
    <rect x="22" y="52" width="20" height="4" fill="#f8fafc" />
  </svg>
);

// Vallam Kali Snake Boat Pixel Art Banner
export const VallamKaliPixelArt: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative ${className}`}>
    <svg viewBox="0 0 600 70" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
      {/* Snake Boat (Chundan Vallam) Hull */}
      <path
        d="M20,40 Q100,52 300,52 Q500,52 570,30 L585,15 L582,15 L565,34 Q500,56 300,56 Q100,56 18,44 Z"
        fill="#78350f"
        stroke="#451a03"
        strokeWidth="1.5"
      />
      {/* Raised prow / tail ornament */}
      <rect x="580" y="10" width="8" height="8" fill="#facc15" />
      <rect x="576" y="18" width="6" height="6" fill="#eab308" />

      {/* Rowers in Synchrony */}
      {Array.from({ length: 24 }).map((_, i) => {
        const xPos = 60 + i * 20;
        return (
          <g key={i}>
            {/* Rower head */}
            <circle cx={xPos} cy="36" r="2.5" fill="#fef08a" />
            {/* Rower body */}
            <rect x={xPos - 2} y="38" width="4" height="6" fill="#ca8a04" />
            {/* Oar paddle entering water */}
            <line x1={xPos + 1} y1="40" x2={xPos - 6} y2="58" stroke="#84cc16" strokeWidth="1.5" />
          </g>
        );
      })}

      {/* Water reflection ripples */}
      <rect x="40" y="58" width="520" height="2" fill="#22c55e" opacity="0.6" />
      <rect x="80" y="62" width="440" height="2" fill="#16a34a" opacity="0.4" />
      <rect x="120" y="66" width="360" height="2" fill="#14532d" opacity="0.3" />
    </svg>
  </div>
);
