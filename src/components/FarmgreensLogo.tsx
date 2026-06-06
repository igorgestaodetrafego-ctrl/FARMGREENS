import React from 'react';

interface LogoProps {
  primaryColor: string;
  accentColor: string;
  size?: number | string;
  className?: string;
}

export default function FarmgreensLogo({ primaryColor, accentColor, size = 120, className = "" }: LogoProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none drop-shadow-md ${className}`}
    >
      {/* Outer Circle with dynamically selected brand primary color */}
      <circle cx="100" cy="100" r="94" fill={primaryColor} />
      
      {/* Outer White Ring */}
      <circle cx="100" cy="100" r="90" stroke="#FFFFFF" strokeWidth="3" fill="none" />
      
      {/* Inner White concentric ring */}
      <circle cx="100" cy="100" r="76" stroke="#FFFFFF" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
      <circle cx="100" cy="100" r="72" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />

      {/* DEFINITIONS for Text Paths */}
      <defs>
        {/* Top Text Path: Clockwise arc from left to right */}
        <path 
          id="topTextPath" 
          d="M 28 100 A 72 72 0 0 1 172 100" 
          fill="none" 
        />
        {/* Bottom Text Path: Clockwise arc from left to right for bottom */}
        <path 
          id="bottomTextPath" 
          d="M 172 100 A 72 72 0 0 1 28 100" 
          fill="none" 
        />
      </defs>

      {/* CURVED TEXTS */}
      {/* Top Text: "DA FAZENDA PARA SUA MESA" */}
      <text fill="#FFFFFF" fontSize="10.5" fontWeight="bold" letterSpacing="1.2">
        <textPath href="#topTextPath" startOffset="50%" textAnchor="middle">
          DA FAZENDA PARA SUA MESA
        </textPath>
      </text>

      {/* Bottom Text: "CONTÉM CARINHO" */}
      <text fill="#FFFFFF" fontSize="10.5" fontWeight="bold" letterSpacing="1.5">
        <textPath href="#bottomTextPath" startOffset="50%" textAnchor="middle">
          CONTÉM CARINHO
        </textPath>
      </text>

      {/* BARN HOUSE ILLUSTRATION (High fidelity vector inside the upper half of circle) */}
      <g transform="translate(68, 52)">
        {/* Sunbeam / background sky rays */}
        <path d="M-10 13 H74 M-4 8 H68 M4 3 H60" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
        
        {/* Barn Roof line */}
        <path d="M 32 0 L 0 12 L 0 25 L 12 25 L 12 36 L 52 36 L 52 25 L 64 25 L 64 12 Z" fill="#FFFFFF" fillOpacity="0.15" />
        <path d="M 32 0 L 0 12 L 4 14 L 32 4 L 60 14 L 64 12 Z" fill="#FFFFFF" />
        
        {/* Barn Main building structure */}
        <rect x="8" y="13" width="48" height="23" fill="#FFFFFF" />
        
        {/* Barn details (green cutout, showing base primary colors through) */}
        <rect x="12" y="17" width="14" height="19" fill={primaryColor} />
        <rect x="38" y="17" width="14" height="19" fill={primaryColor} />
        <polygon points="26,17 38,17 38,36 26,36" fill={primaryColor} />
        
        {/* Wooden Barn X detailing on doors in white */}
        <line x1="28" y1="19" x2="36" y2="34" stroke="#FFFFFF" strokeWidth="1.5" />
        <line x1="36" y1="19" x2="28" y2="34" stroke="#FFFFFF" strokeWidth="1.5" />
        
        {/* Windows */}
        <rect x="15" y="21" width="8" height="8" fill="#FFFFFF" />
        <rect x="41" y="21" width="8" height="8" fill="#FFFFFF" />
        {/* Window grid */}
        <line x1="19" y1="21" x2="19" y2="29" stroke={primaryColor} strokeWidth="1" />
        <line x1="15" y1="25" x2="23" y2="25" stroke={primaryColor} strokeWidth="1" />
        <line x1="45" y1="21" x2="45" y2="29" stroke={primaryColor} strokeWidth="1" />
        <line x1="41" y1="25" x2="49" y2="25" stroke={primaryColor} strokeWidth="1" />
      </g>

      {/* MIDDLE BANNER BAGDE ("FARM GREENS") */}
      {/* Curved/Styled white container with black/shadow styling */}
      <path 
        d="M 16 112 C 40 114, 160 114, 184 112 C 188 112, 190 102, 184 82 C 170 82, 30 82, 16 82 C 10 102, 12 112, 16 112 Z" 
        fill="#FFFFFF" 
        stroke="#000000" 
        strokeWidth="1"
        strokeOpacity="0.1"
      />
      {/* Prominent White banner outline */}
      <path 
        d="M 14 110 L 14 84 L 186 84 L 186 110 Z" 
        fill="#FFFFFF" 
      />

      {/* Bold "FARM" logo text in Red */}
      <text 
        x="56" 
        y="103" 
        fill={accentColor} 
        fontSize="19" 
        style={{ fontFamily: 'Impact, Arial Black, sans-serif' }} 
        fontWeight="900" 
        letterSpacing="0.2"
      >
        FARM
      </text>

      {/* Bold "GREENS" logo text in Red */}
      <text 
        x="105" 
        y="103" 
        fill={accentColor} 
        fontSize="19" 
        style={{ fontFamily: 'Impact, Arial Black, sans-serif' }} 
        fontWeight="900" 
        letterSpacing="0.2"
      >
        GREENS
      </text>

      {/* SUBHEADING: "ALIMENTAÇÃO SAUDÁVEL" in small banner */}
      <rect x="42" y="113" width="116" height="12" rx="4" fill={primaryColor} />
      <text 
        x="100" 
        y="122" 
        fill="#FFFFFF" 
        fontSize="7.5" 
        fontWeight="bold" 
        textAnchor="middle" 
        letterSpacing="0.8"
      >
        ALIMENTAÇÃO SAUDÁVEL
      </text>

      {/* GREEN HILLS / VEGETATION LINES (At the bottom half) */}
      <g transform="translate(0, 4)">
        {/* Curving agricultural lines */}
        <path d="M 40 148 Q 100 134, 160 148" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
        <path d="M 52 158 Q 100 145, 148 158" stroke="#FFFFFF" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.1" />
      </g>
    </svg>
  );
}
