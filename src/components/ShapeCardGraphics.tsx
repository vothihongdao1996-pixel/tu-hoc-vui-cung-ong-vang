import React, { useId } from 'react';

/**
 * High-fidelity, textbook-accurate SVG illustrations for Grade 1 Geometry:
 * - True 3D isometric solids (Khối lập phương, Khối hộp chữ nhật, Hình cầu, Hình trụ, Hình nón)
 *   showing 3 clear spatial dimensions & light/mid/shadow shading.
 * - Strictly flat front-facing 2D shapes (Hình tròn, Hình vuông, Hình tam giác, Hình chữ nhật)
 *   so Grade 1 students accurately distinguish 2D flat shapes from 3D solids.
 */

type SvgProps = { className?: string };

// ============================================================================
// 1. KHỐI LẬP PHƯƠNG (3D ISOMETRIC CUBES - 6 MẶT HÌNH VUÔNG BẰNG NHAU)
// ============================================================================

export const ConXucXacSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-t`} x1="60" y1="14" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F1F5F9" />
        </linearGradient>
        <linearGradient id={`${uid}-l`} x1="18" y1="40" x2="60" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={`${uid}-r`} x1="60" y1="40" x2="102" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="40" ry="7" fill={`url(#${uid}-sh)`} />
      <path d="M20 42 L60 64 L60 104 L20 82 Z" fill={`url(#${uid}-l)`} stroke="#64748B" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M60 64 L100 42 L100 82 L60 104 Z" fill={`url(#${uid}-r)`} stroke="#64748B" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M60 20 L100 42 L60 64 L20 42 Z" fill={`url(#${uid}-t)`} stroke="#64748B" strokeWidth="2.4" strokeLinejoin="round" />
      {/* 1 red pip on top */}
      <ellipse cx="60" cy="42" rx="7" ry="4.5" fill="#EF4444" stroke="#B91C1C" strokeWidth="1" />
      <ellipse cx="58.5" cy="40.5" rx="2" ry="1.2" fill="#FFFFFF" opacity="0.65" />
      {/* 2 pips on left */}
      <ellipse cx="34" cy="64" rx="3.8" ry="5.4" fill="#1E293B" transform="rotate(-28 34 64)" />
      <ellipse cx="46" cy="83" rx="3.8" ry="5.4" fill="#1E293B" transform="rotate(-28 46 83)" />
      {/* 3 pips on right */}
      <ellipse cx="73" cy="67" rx="3.5" ry="5" fill="#1E293B" transform="rotate(28 73 67)" />
      <ellipse cx="80" cy="74" rx="3.5" ry="5" fill="#1E293B" transform="rotate(28 80 74)" />
      <ellipse cx="87" cy="81" rx="3.5" ry="5" fill="#1E293B" transform="rotate(28 87 81)" />
      <path d="M60 22 L98 42 M22 42 L60 63 M60 64 L60 102" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.75" />
    </svg>
  );
};

export const KhoiRubikSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  // Isometric 3x3 cube: origin (60, 62), u = (40/3, -22/3), v = (-40/3, -22/3), down = (0, 40/3)
  const ux = 40 / 3;
  const uy = -22 / 3;
  const vx = -40 / 3;
  const vy = -22 / 3;
  const dy = 40 / 3;
  const cx = 60;
  const cy = 62;

  const topColors = [
    '#FACC15', '#EF4444', '#FACC15',
    '#FFFFFF', '#FACC15', '#3B82F6',
    '#22C55E', '#F97316', '#FACC15',
  ];
  const leftColors = [
    '#EF4444', '#3B82F6', '#EF4444',
    '#F97316', '#EF4444', '#FFFFFF',
    '#EF4444', '#22C55E', '#FACC15',
  ];
  const rightColors = [
    '#2563EB', '#22C55E', '#2563EB',
    '#FACC15', '#2563EB', '#EF4444',
    '#FFFFFF', '#2563EB', '#F97316',
  ];

  const pt = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;

  const topTiles: React.ReactNode[] = [];
  const leftTiles: React.ReactNode[] = [];
  const rightTiles: React.ReactNode[] = [];

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const k = i * 3 + j;
      // Top face (in +u, +v from center)
      const t0x = cx + i * ux + j * vx;
      const t0y = cy + i * uy + j * vy;
      topTiles.push(
        <polygon
          key={`t-${k}`}
          points={`${pt(t0x, t0y)} ${pt(t0x + ux, t0y + uy)} ${pt(t0x + ux + vx, t0y + uy + vy)} ${pt(t0x + vx, t0y + vy)}`}
          fill={topColors[k]}
          stroke="#0F172A"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      );
      // Left face (in +v, +down from center)
      const l0x = cx + i * vx;
      const l0y = cy + i * vy + j * dy;
      leftTiles.push(
        <polygon
          key={`l-${k}`}
          points={`${pt(l0x, l0y)} ${pt(l0x + vx, l0y + vy)} ${pt(l0x + vx, l0y + vy + dy)} ${pt(l0x, l0y + dy)}`}
          fill={leftColors[k]}
          stroke="#0F172A"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      );
      // Right face (in +u, +down from center)
      const r0x = cx + i * ux;
      const r0y = cy + i * uy + j * dy;
      rightTiles.push(
        <polygon
          key={`r-${k}`}
          points={`${pt(r0x, r0y)} ${pt(r0x + ux, r0y + uy)} ${pt(r0x + ux, r0y + uy + dy)} ${pt(r0x, r0y + dy)}`}
          fill={rightColors[k]}
          stroke="#0F172A"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      );
    }
  }

  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="40" ry="7" fill={`url(#${uid}-sh)`} />
      {topTiles}
      {leftTiles}
      {rightTiles}
      {/* Subtle shading overlay on left & right faces for unmistakable 3D depth */}
      <polygon points="20,40 60,62 60,102 20,80" fill="#0F172A" opacity="0.14" pointerEvents="none" />
      <polygon points="60,62 100,40 100,80 60,102" fill="#0F172A" opacity="0.06" pointerEvents="none" />
    </svg>
  );
};

export const KhoiGoLapPhuongSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-t`} x1="60" y1="18" x2="60" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
        <linearGradient id={`${uid}-l`} x1="20" y1="40" x2="60" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={`${uid}-r`} x1="60" y1="40" x2="100" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="40" ry="7" fill={`url(#${uid}-sh)`} />
      {/* 3 Equal Square Faces of Wooden Toy Cube */}
      <path d="M20 42 L60 64 L60 104 L20 82 Z" fill={`url(#${uid}-l)`} stroke="#78350F" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M60 64 L100 42 L100 82 L60 104 Z" fill={`url(#${uid}-r)`} stroke="#78350F" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M60 20 L100 42 L60 64 L20 42 Z" fill={`url(#${uid}-t)`} stroke="#78350F" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Carved Wooden Inner Square Borders */}
      <path d="M60 27 L90 42 L60 57 L30 42 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M26 50 L54 66 L54 96 L26 80 Z" fill="#F59E0B" opacity="0.4" stroke="#92400E" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M66 66 L94 50 L94 80 L66 96 Z" fill="#FCD34D" opacity="0.45" stroke="#B45309" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Star emblem on top, wood grain lines on sides */}
      <polygon points="60,33 63,39 69,40 64.5,44 65.5,49 60,46.5 54.5,49 55.5,44 51,40 57,39" fill="#DC2626" />
      <path d="M31 61 L48 71 M31 70 L48 80 M31 78 L48 88" stroke="#78350F" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
      <path d="M72 71 L89 61 M72 80 L89 70 M72 88 L89 78" stroke="#78350F" strokeWidth="1.4" strokeLinecap="round" opacity="0.4" />
      <path d="M60 21 L98 42 M22 42 L60 63 M60 64 L60 102" stroke="#FEF9C3" strokeWidth="1.4" opacity="0.7" />
    </svg>
  );
};

export const HopQuaLapPhuongSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="110" rx="40" ry="7" fill={`url(#${uid}-sh)`} />
      {/* 3 equal square faces */}
      <path d="M22 46 L60 67 L60 105 L22 84 Z" fill="#E11D48" stroke="#881337" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M60 67 L98 46 L98 84 L60 105 Z" fill="#FB7185" stroke="#881337" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M60 25 L98 46 L60 67 L22 46 Z" fill="#FDA4AF" stroke="#881337" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Gold Ribbons wrapping all 3 faces */}
      <path d="M36 54 L46 59.5 L46 97.5 L36 92 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
      <path d="M74 59.5 L84 54 L84 92 L74 97.5 Z" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" />
      <path d="M36 54 L74 33 L84 38.5 L46 59.5 Z" fill="#FEF08A" stroke="#B45309" strokeWidth="1.2" />
      <path d="M46 33 L84 54 L74 59.5 L36 38.5 Z" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" />
      {/* Cute Top Bow */}
      <path d="M60 44 C46 28, 36 34, 48 44 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M60 44 C74 28, 84 34, 72 44 Z" fill="#FDE047" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="60" cy="44" r="5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
    </svg>
  );
};

export const VienDaLanhSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0369A1" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0369A1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-t`} x1="60" y1="20" x2="60" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id={`${uid}-l`} x1="20" y1="42" x2="60" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`${uid}-r`} x1="60" y1="42" x2="100" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="40" ry="7" fill={`url(#${uid}-sh)`} />
      <path d="M20 42 L60 64 L60 104 L20 82 Z" fill={`url(#${uid}-l)`} stroke="#0369A1" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M60 64 L100 42 L100 82 L60 104 Z" fill={`url(#${uid}-r)`} stroke="#0369A1" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M60 20 L100 42 L60 64 L20 42 Z" fill={`url(#${uid}-t)`} stroke="#0369A1" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Translucent frost facets & shine */}
      <path d="M36 42 L60 29 L84 42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      <path d="M28 54 L46 64 L46 86" stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      <path d="M90 54 L70 66" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      <circle cx="76" cy="79" r="3" fill="#FFFFFF" opacity="0.65" />
      <circle cx="84" cy="70" r="1.8" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
};

// ============================================================================
// 2. KHỐI HỘP CHỮ NHẬT (3D RECTANGULAR PRISMS - RÕ CHIỀU DÀI, RỘNG, CAO)
// ============================================================================

export const HopSuaTuoi3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="111" rx="34" ry="6" fill={`url(#${uid}-sh)`} />
      {/* Bent Straw on Top */}
      <path d="M74 28 L74 11 L89 16" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Tall Rectangular Prism: Front (32..74, 30..104) + Right Depth Side (74..94, 20..92) + Top */}
      <polygon points="32,30 74,30 94,19 52,19" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="74,30 94,19 94,93 74,104" fill="#0284C7" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="32" y="30" width="42" height="74" rx="2" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
      {/* Blue Milk Wave Band on Front */}
      <path d="M33 44 Q46 38 55 45 T73 43 L73 84 Q60 90 50 83 T33 85 Z" fill="#38BDF8" />
      <path d="M75 43 L93 33 L93 73 L75 83 Z" fill="#0369A1" opacity="0.45" />
      {/* White Milk Splash Circle */}
      <circle cx="53" cy="64" r="12" fill="#FFFFFF" />
      <path d="M53 55 C57 60, 59 64, 59 67 A6 6 0 1 1 47 67 C47 64, 49 60, 53 55 Z" fill="#0EA5E9" />
      {/* Straw Hole */}
      <ellipse cx="74" cy="25" rx="3.5" ry="2" fill="#0369A1" />
    </svg>
  );
};

export const HopBut3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="101" rx="48" ry="8" fill={`url(#${uid}-sh)`} />
      {/* Long Horizontal Rectangular Prism Pencil Case */}
      {/* Top Face */}
      <polygon points="10,60 80,34 110,48 40,74" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Long Front-Left Face */}
      <polygon points="10,60 40,74 40,94 10,80" fill="#0284C7" stroke="#0369A1" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Long Front-Right Face */}
      <polygon points="40,74 110,48 110,68 40,94" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Lid Seam & Clasp */}
      <path d="M10 67 L40 81 L110 55" stroke="#BAE6FD" strokeWidth="2" />
      <polygon points="69,62 81,57.5 81,66 69,70.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Pencil motif on top */}
      <line x1="36" y1="60" x2="84" y2="43" stroke="#FEF08A" strokeWidth="4.5" strokeLinecap="round" />
      <polygon points="84,43 91,40.5 86,45.5" fill="#FDE68A" />
      <line x1="36" y1="60" x2="41" y2="58.2" stroke="#FB7185" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
};

export const HopKhanGiay3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="102" rx="46" ry="7.5" fill={`url(#${uid}-sh)`} />
      {/* Long Rectangular Tissue Box */}
      <polygon points="12,58 78,36 108,50 42,72" fill="#A7F3D0" stroke="#047857" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="12,58 42,72 42,96 12,82" fill="#10B981" stroke="#047857" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="42,72 108,50 108,74 42,96" fill="#34D399" stroke="#047857" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Decorative Stripe on Front */}
      <polygon points="42,80 108,58 108,65 42,87" fill="#ECFDF5" opacity="0.85" />
      {/* Oval Top Slot */}
      <ellipse cx="60" cy="54" rx="18" ry="6" transform="rotate(-18 60 54)" fill="#065F46" />
      {/* Fluffy White Tissue Coming Out */}
      <path d="M51 54 C46 38, 42 26, 54 22 C62 19, 66 29, 73 24 C80 20, 82 35, 70 49 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M58 51 C56 38, 60 30, 65 29" stroke="#E2E8F0" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
};

export const VienGach3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="102" rx="46" ry="8" fill={`url(#${uid}-sh)`} />
      {/* Single 3D Isometric Terracotta Clay Brick (Clearly Long Rectangular Prism!) */}
      <polygon points="10,58 76,34 110,49 44,73" fill="#FB923C" stroke="#9A3412" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="10,58 44,73 44,95 10,80" fill="#C2410C" stroke="#9A3412" strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="44,73 110,49 110,71 44,95" fill="#EA580C" stroke="#9A3412" strokeWidth="2.3" strokeLinejoin="round" />
      {/* 3 Brick Top Hollow Indentations for instant brick recognition */}
      <ellipse cx="42" cy="59" rx="7" ry="3.4" transform="rotate(-19 42 59)" fill="#9A3412" />
      <ellipse cx="60" cy="52.5" rx="7" ry="3.4" transform="rotate(-19 60 52.5)" fill="#9A3412" />
      <ellipse cx="78" cy="46" rx="7" ry="3.4" transform="rotate(-19 78 46)" fill="#9A3412" />
      {/* Crisp highlight edges */}
      <path d="M12 58 L44 72 L108 49" stroke="#FED7AA" strokeWidth="1.6" opacity="0.7" />
    </svg>
  );
};

export const HopDungGiay3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="104" rx="46" ry="8" fill={`url(#${uid}-sh)`} />
      {/* Base Box */}
      <polygon points="14,54 44,70 44,98 14,82" fill="#D97706" stroke="#78350F" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="44,70 106,48 106,76 44,98" fill="#F59E0B" stroke="#78350F" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Overlapping Lid */}
      <polygon points="11,46 75,24 109,40 45,62" fill="#FDE68A" stroke="#78350F" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="11,46 45,62 45,71 11,55" fill="#B45309" stroke="#78350F" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="45,62 109,40 109,49 45,71" fill="#D97706" stroke="#78350F" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Label Sticker on Front Side */}
      <polygon points="56,74 78,66 78,79 56,87" fill="#FFFFFF" stroke="#92400E" strokeWidth="1.4" />
      <line x1="60" y1="77" x2="74" y2="72" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="60" y1="82" x2="71" y2="78" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

export const QuyenSachDay3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="105" rx="44" ry="8" fill={`url(#${uid}-sh)`} />
      {/* Thick 3D Hardcover Book */}
      {/* Bottom Cover */}
      <polygon points="16,74 52,94 106,66 70,46" fill="#1E3A8A" stroke="#1E3A8A" strokeWidth="2" strokeLinejoin="round" />
      {/* Spine (Left) */}
      <polygon points="16,56 52,76 52,94 16,74" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Cream Stacked Pages (Right) */}
      <polygon points="52,76 104,49 104,65 52,92" fill="#FEFCE8" stroke="#94A3B8" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="54" y1="81" x2="103" y2="55" stroke="#CBD5E1" strokeWidth="1.2" />
      <line x1="54" y1="86" x2="103" y2="60" stroke="#CBD5E1" strokeWidth="1.2" />
      {/* Top Cover */}
      <polygon points="16,56 70,28 106,48 52,76" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.3" strokeLinejoin="round" />
      {/* Title Patch on Cover */}
      <polygon points="44,50 72,36 86,44 58,58" fill="#FEF08A" stroke="#1D4ED8" strokeWidth="1.4" />
    </svg>
  );
};

export const HopQuaChuNhat3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="103" rx="46" ry="8" fill={`url(#${uid}-sh)`} />
      {/* Clearly Elongated Rectangular Gift Box */}
      <polygon points="12,58 76,34 108,50 44,74" fill="#C4B5FD" stroke="#5B21B6" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="12,58 44,74 44,96 12,80" fill="#7C3AED" stroke="#5B21B6" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="44,74 108,50 108,72 44,96" fill="#8B5CF6" stroke="#5B21B6" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Ribbons */}
      <polygon points="24,64 32,68 32,90 24,86" fill="#FACC15" stroke="#B45309" strokeWidth="1.2" />
      <polygon points="71,64 81,60 81,82 71,86" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" />
      <polygon points="24,64 88,40 96,44 32,68" fill="#FEF08A" stroke="#B45309" strokeWidth="1.2" />
      <polygon points="40,47 81,60 71,64 30,51" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" />
      {/* Top Bow */}
      <path d="M60 52 C48 38, 40 43, 50 52 Z" fill="#FACC15" stroke="#B45309" strokeWidth="1.6" />
      <path d="M60 52 C72 38, 80 43, 70 52 Z" fill="#FDE047" stroke="#B45309" strokeWidth="1.6" />
      <circle cx="60" cy="52" r="4.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
    </svg>
  );
};

export const ChiecTuLanh3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 240 280" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-top`} x1="50" y1="35" x2="185" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id={`${uid}-side`} x1="150" y1="35" x2="185" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id={`${uid}-d1`} x1="50" y1="37" x2="150" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <linearGradient id={`${uid}-d2`} x1="50" y1="98" x2="150" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="246" rx="85" ry="12" fill={`url(#${uid}-sh)`} />
      <path d="M56 226 L66 226 L68 238 L54 238 Z" fill="#1E293B" />
      <path d="M134 226 L144 226 L146 238 L132 238 Z" fill="#1E293B" />
      <path d="M172 206 L180 206 L182 216 L170 216 Z" fill="#334155" />
      <polygon points="150,35 185,15 185,195 150,218" fill={`url(#${uid}-side)`} stroke="#0369A1" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="50,35 150,35 185,15 85,15" fill={`url(#${uid}-top)`} stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="150" y1="94" x2="185" y2="74" stroke="#075985" strokeWidth="2.5" />
      <rect x="50" y="37" width="98" height="56" rx="4" fill={`url(#${uid}-d1)`} stroke="#0284C7" strokeWidth="2.5" />
      <rect x="135" y="50" width="6" height="30" rx="3" fill="#64748B" />
      <rect x="50" y="98" width="98" height="120" rx="4" fill={`url(#${uid}-d2)`} stroke="#0284C7" strokeWidth="2.5" />
      <rect x="135" y="112" width="6" height="56" rx="3" fill="#64748B" />
      <rect x="64" y="140" width="28" height="36" rx="4" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
    </svg>
  );
};

// ============================================================================
// 3. HÌNH CẦU, HÌNH TRỤ, HÌNH NÓN (3D DISTRACTORS FOR MATH-15)
// ============================================================================

export const QuaBongDaSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-sp`} cx="36%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="36" ry="7" fill={`url(#${uid}-sh)`} />
      <circle cx="60" cy="58" r="43" fill={`url(#${uid}-sp)`} stroke="#475569" strokeWidth="2.4" />
      <polygon points="60,42 74,52 69,68 51,68 46,52" fill="#1E293B" />
      <path d="M60 42 L60 22 M74 52 L94 48 M69 68 L84 84 M51 68 L36 84 M46 52 L26 48" stroke="#475569" strokeWidth="2" />
      <polygon points="94,48 101,62 94,76 84,84 80,72" fill="#1E293B" opacity="0.9" />
      <polygon points="26,48 19,62 26,76 36,84 40,72" fill="#1E293B" opacity="0.9" />
      <polygon points="44,18 60,22 76,18 70,15 50,15" fill="#1E293B" opacity="0.88" />
      <ellipse cx="44" cy="36" rx="13" ry="7" fill="#FFFFFF" opacity="0.5" transform="rotate(-30 44 36)" />
    </svg>
  );
};

export const QuaBongRoSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-sp`} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="55%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#C2410C" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="36" ry="7" fill={`url(#${uid}-sh)`} />
      <circle cx="60" cy="58" r="43" fill={`url(#${uid}-sp)`} stroke="#7C2D12" strokeWidth="2.4" />
      <path d="M17 58 H103" stroke="#431407" strokeWidth="2.4" />
      <path d="M60 15 V101" stroke="#431407" strokeWidth="2.4" />
      <path d="M32 25 C48 44, 48 72, 32 91" stroke="#431407" strokeWidth="2.4" fill="none" />
      <path d="M88 25 C72 44, 72 72, 88 91" stroke="#431407" strokeWidth="2.4" fill="none" />
      <ellipse cx="44" cy="35" rx="12" ry="6.5" fill="#FFFFFF" opacity="0.32" transform="rotate(-28 44 35)" />
    </svg>
  );
};

export const QuaCamSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-sp`} cx="35%" cy="32%" r="66%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="45%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="34" ry="7" fill={`url(#${uid}-sh)`} />
      <circle cx="60" cy="64" r="39" fill={`url(#${uid}-sp)`} stroke="#C2410C" strokeWidth="2.3" />
      {/* Stem & Green Leaf */}
      <path d="M60 25 L60 15" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M61 21 C72 10, 88 12, 86 24 C78 30, 66 28, 61 21 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
      <ellipse cx="44" cy="46" rx="11" ry="6" fill="#FFFFFF" opacity="0.38" transform="rotate(-30 44 46)" />
      <circle cx="76" cy="76" r="1.5" fill="#9A3412" opacity="0.4" />
      <circle cx="82" cy="68" r="1.5" fill="#9A3412" opacity="0.4" />
      <circle cx="70" cy="84" r="1.5" fill="#9A3412" opacity="0.4" />
    </svg>
  );
};

export const QuaDuaHauSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-sp`} cx="36%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="55%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#15803D" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="36" ry="7" fill={`url(#${uid}-sh)`} />
      <circle cx="60" cy="60" r="42" fill={`url(#${uid}-sp)`} stroke="#14532D" strokeWidth="2.4" />
      <path d="M60 18 C54 44, 54 76, 60 102" stroke="#14532D" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />
      <path d="M44 21 C32 45, 32 75, 44 99" stroke="#14532D" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />
      <path d="M76 21 C88 45, 88 75, 76 99" stroke="#14532D" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />
      <path d="M60 18 Q64 10 70 13" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="44" cy="39" rx="11" ry="6" fill="#FFFFFF" opacity="0.35" transform="rotate(-28 44 39)" />
    </svg>
  );
};

export const QuaBongTennisSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-sp`} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#ECFCCB" />
          <stop offset="50%" stopColor="#BEF264" />
          <stop offset="100%" stopColor="#65A30D" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="35" ry="7" fill={`url(#${uid}-sh)`} />
      <circle cx="60" cy="58" r="42" fill={`url(#${uid}-sp)`} stroke="#4D7C0F" strokeWidth="2.4" />
      <path d="M30 28 C48 44, 48 72, 30 88" stroke="#FFFFFF" strokeWidth="4.2" fill="none" />
      <path d="M90 28 C72 44, 72 72, 90 88" stroke="#FFFFFF" strokeWidth="4.2" fill="none" />
      <ellipse cx="45" cy="35" rx="10" ry="5.5" fill="#FFFFFF" opacity="0.4" transform="rotate(-28 45 35)" />
    </svg>
  );
};

export const HopSuaBotSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-b`} x1="28" y1="40" x2="92" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="30%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id={`${uid}-lbl`} x1="28" y1="52" x2="92" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="30%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="109" rx="36" ry="7" fill={`url(#${uid}-sh)`} />
      <path d="M28 32 L92 32 L92 92 C92 101, 28 101, 28 92 Z" fill={`url(#${uid}-b)`} stroke="#475569" strokeWidth="2.2" />
      <path d="M28 46 L92 46 L92 80 C92 88, 28 88, 28 80 Z" fill={`url(#${uid}-lbl)`} />
      <ellipse cx="60" cy="64" rx="15" ry="10" fill="#FFFFFF" opacity="0.95" />
      <path d="M60 57 C63 61, 65 64, 65 66.5 A5 5 0 1 1 55 66.5 C55 64, 57 61, 60 57 Z" fill="#0EA5E9" />
      <ellipse cx="60" cy="32" rx="32" ry="9" fill="#94A3B8" stroke="#475569" strokeWidth="1.6" />
      <ellipse cx="60" cy="27" rx="30" ry="8" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
      <path d="M41 35 L41 94" stroke="#FFFFFF" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
    </svg>
  );
};

export const ChiecTrong3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-d`} x1="22" y1="60" x2="98" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B91C1C" />
          <stop offset="35%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="107" rx="40" ry="7" fill={`url(#${uid}-sh)`} />
      {/* Cylindrical Drum Body */}
      <path d="M22 42 L98 42 L98 86 C98 98, 22 98, 22 86 Z" fill={`url(#${uid}-d)`} stroke="#7F1D1D" strokeWidth="2.3" />
      {/* Yellow Zigzag Cord */}
      <path d="M24 50 L36 86 L48 50 L60 88 L72 50 L84 86 L96 50" stroke="#FDE047" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Round Top Drumhead */}
      <ellipse cx="60" cy="42" rx="38" ry="13" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
      <ellipse cx="60" cy="42" rx="32" ry="9.5" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
      {/* Drumsticks */}
      <line x1="28" y1="22" x2="56" y2="41" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
      <circle cx="56" cy="41" r="3.5" fill="#F59E0B" />
      <line x1="92" y1="22" x2="64" y2="41" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
      <circle cx="64" cy="41" r="3.5" fill="#F59E0B" />
    </svg>
  );
};

export const ChiecCoc3DSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-c`} x1="28" y1="60" x2="86" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="35%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <ellipse cx="58" cy="108" rx="34" ry="7" fill={`url(#${uid}-sh)`} />
      {/* Cup Handle */}
      <path d="M84 46 C104 46, 104 82, 84 82" stroke="#D97706" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M84 46 C104 46, 104 82, 84 82" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Cylindrical Cup Body */}
      <path d="M28 34 L86 34 L86 90 C86 100, 28 100, 28 90 Z" fill={`url(#${uid}-c)`} stroke="#92400E" strokeWidth="2.3" />
      {/* Round Top Rim */}
      <ellipse cx="57" cy="34" rx="29" ry="9" fill="#FEF9C3" stroke="#92400E" strokeWidth="2.3" />
      <ellipse cx="57" cy="35" rx="22" ry="5.5" fill="#BAE6FD" />
      <path d="M40 46 L40 88" stroke="#FFFFFF" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
    </svg>
  );
};

export const OcQueSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-md select-none`}>
      <defs>
        <radialGradient id={`${uid}-sh`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="111" rx="20" ry="5" fill={`url(#${uid}-sh)`} />
      {/* Cone Body */}
      <polygon points="34,48 86,48 60,108" fill="#F59E0B" stroke="#92400E" strokeWidth="2.3" strokeLinejoin="round" />
      <path d="M42 58 L72 78 M47 72 L67 86 M78 58 L48 78 M73 72 L53 86" stroke="#B45309" strokeWidth="1.5" opacity="0.7" />
      {/* Ice Cream Scoop */}
      <circle cx="60" cy="38" r="24" fill="#F472B6" stroke="#BE185D" strokeWidth="2.2" />
      <circle cx="42" cy="46" r="10" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
      <circle cx="78" cy="46" r="10" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
      <circle cx="60" cy="47" r="11" fill="#F472B6" />
      <circle cx="60" cy="14" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
    </svg>
  );
};

// ============================================================================
// 4. HÌNH PHẲNG 2D - HÌNH TRÒN (STRICTLY FLAT FRONT-FACING CIRCLES)
// ============================================================================

export const DongHoTronSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <circle cx="60" cy="60" r="46" fill="#EF4444" stroke="#991B1B" strokeWidth="3" />
    <circle cx="60" cy="60" r="38" fill="#FFFFFF" stroke="#FCA5A5" strokeWidth="2" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      const r1 = deg % 90 === 0 ? 29 : 32;
      const r2 = 35;
      return (
        <line
          key={deg}
          x1={60 + r1 * Math.sin(rad)}
          y1={60 - r1 * Math.cos(rad)}
          x2={60 + r2 * Math.sin(rad)}
          y2={60 - r2 * Math.cos(rad)}
          stroke="#1E293B"
          strokeWidth={deg % 90 === 0 ? 3 : 1.8}
          strokeLinecap="round"
        />
      );
    })}
    <line x1="60" y1="60" x2="60" y2="34" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
    <line x1="60" y1="60" x2="79" y2="60" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="60" cy="60" r="4.5" fill="#1E293B" />
  </svg>
);

export const BanhXeDapSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <circle cx="60" cy="60" r="46" fill="#334155" stroke="#0F172A" strokeWidth="3" />
    <circle cx="60" cy="60" r="37" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
    {[0, 30, 60, 90, 120, 150].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return (
        <line
          key={deg}
          x1={60 - 36 * Math.cos(rad)}
          y1={60 - 36 * Math.sin(rad)}
          x2={60 + 36 * Math.cos(rad)}
          y2={60 + 36 * Math.sin(rad)}
          stroke="#64748B"
          strokeWidth="2"
        />
      );
    })}
    <circle cx="60" cy="60" r="9" fill="#F59E0B" stroke="#92400E" strokeWidth="2.2" />
    <circle cx="60" cy="60" r="3.5" fill="#FFFFFF" />
  </svg>
);

export const DiaSuTronSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <circle cx="60" cy="60" r="46" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
    <circle cx="60" cy="60" r="39" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeDasharray="5 4" />
    <circle cx="60" cy="60" r="29" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="2" />
    <circle cx="60" cy="60" r="6" fill="#38BDF8" opacity="0.5" />
  </svg>
);

export const DongXuSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <circle cx="60" cy="60" r="45" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
    <circle cx="60" cy="60" r="36" fill="#FDE047" stroke="#D97706" strokeWidth="2.2" strokeDasharray="4 3" />
    <polygon points="60,34 66,50 84,50 70,60 75,77 60,67 45,77 50,60 36,50 54,50" fill="#D97706" />
  </svg>
);

export const DiaCDSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
      <defs>
        <linearGradient id={`${uid}-cd`} x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="30%" stopColor="#DDD6FE" />
          <stop offset="60%" stopColor="#FCE7F3" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="46" fill={`url(#${uid}-cd)`} stroke="#64748B" strokeWidth="2.6" />
      <path d="M60 60 L28 28 A45 45 0 0 1 56 15 Z" fill="#FFFFFF" opacity="0.55" />
      <path d="M60 60 L92 92 A45 45 0 0 1 64 105 Z" fill="#FFFFFF" opacity="0.55" />
      <circle cx="60" cy="60" r="16" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
      <circle cx="60" cy="60" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
    </svg>
  );
};

export const BanhQuyTronSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <circle cx="60" cy="60" r="45" fill="#F59E0B" stroke="#92400E" strokeWidth="2.8" />
    <circle cx="60" cy="60" r="39" fill="#FBBF24" />
    <circle cx="44" cy="42" r="5" fill="#78350F" />
    <circle cx="74" cy="40" r="4.5" fill="#78350F" />
    <circle cx="60" cy="60" r="5.5" fill="#78350F" />
    <circle cx="40" cy="70" r="4.5" fill="#78350F" />
    <circle cx="76" cy="72" r="5" fill="#78350F" />
    <circle cx="57" cy="84" r="4" fill="#78350F" />
  </svg>
);

export const CucAoTronSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <circle cx="60" cy="60" r="45" fill="#EC4899" stroke="#9D174D" strokeWidth="3" />
    <circle cx="60" cy="60" r="36" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
    <circle cx="49" cy="49" r="5.5" fill="#FFFFFF" stroke="#9D174D" strokeWidth="2" />
    <circle cx="71" cy="49" r="5.5" fill="#FFFFFF" stroke="#9D174D" strokeWidth="2" />
    <circle cx="49" cy="71" r="5.5" fill="#FFFFFF" stroke="#9D174D" strokeWidth="2" />
    <circle cx="71" cy="71" r="5.5" fill="#FFFFFF" stroke="#9D174D" strokeWidth="2" />
    <line x1="49" y1="49" x2="71" y2="71" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" />
    <line x1="71" y1="49" x2="49" y2="71" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const VongHoaTronSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <circle cx="60" cy="60" r="41" fill="none" stroke="#16A34A" strokeWidth="14" />
    <circle cx="60" cy="60" r="41" fill="none" stroke="#4ADE80" strokeWidth="6" strokeDasharray="10 8" />
    {[0, 60, 120, 180, 240, 300].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      const fx = 60 + 41 * Math.cos(rad);
      const fy = 60 + 41 * Math.sin(rad);
      return (
        <g key={deg}>
          <circle cx={fx} cy={fy} r="8" fill={deg % 120 === 0 ? '#F43F5E' : '#FACC15'} stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx={fx} cy={fy} r="3" fill="#FFFFFF" />
        </g>
      );
    })}
  </svg>
);

// ============================================================================
// 5. HÌNH PHẲNG 2D - HÌNH VUÔNG (STRICTLY FLAT 1:1 SQUARES)
// ============================================================================

export const KhanTayVuongSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="18" y="18" width="84" height="84" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
    <rect x="26" y="26" width="68" height="68" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 4" />
    <line x1="18" y1="46" x2="102" y2="46" stroke="#FB7185" strokeWidth="3.5" opacity="0.55" />
    <line x1="18" y1="74" x2="102" y2="74" stroke="#FB7185" strokeWidth="3.5" opacity="0.55" />
    <line x1="46" y1="18" x2="46" y2="102" stroke="#FB7185" strokeWidth="3.5" opacity="0.55" />
    <line x1="74" y1="18" x2="74" y2="102" stroke="#FB7185" strokeWidth="3.5" opacity="0.55" />
  </svg>
);

export const GachHoaVuongSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="18" y="18" width="84" height="84" fill="#FEF9C3" stroke="#0369A1" strokeWidth="3" />
    <rect x="25" y="25" width="70" height="70" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
    <circle cx="60" cy="60" r="22" fill="#38BDF8" opacity="0.45" />
    <path d="M60 28 L68 52 L92 60 L68 68 L60 92 L52 68 L28 60 L52 52 Z" fill="#0284C7" />
    <circle cx="60" cy="60" r="8" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
  </svg>
);

export const BanhChungVuongSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="18" y="18" width="84" height="84" rx="5" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
    <rect x="25" y="25" width="70" height="70" rx="2" fill="#22C55E" />
    {/* Neat Cross Bamboo Ties */}
    <rect x="44" y="18" width="6" height="84" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
    <rect x="70" y="18" width="6" height="84" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
    <rect x="18" y="44" width="84" height="6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
    <rect x="18" y="70" width="84" height="6" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.2" />
  </svg>
);

export const BanCoVuaSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="16" y="16" width="88" height="88" rx="3" fill="#92400E" stroke="#451A03" strokeWidth="3" />
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3].map((c) => (
        <rect
          key={`${r}-${c}`}
          x={22 + c * 19}
          y={22 + r * 19}
          width="19"
          height="19"
          fill={(r + c) % 2 === 0 ? '#FEF3C7' : '#334155'}
        />
      ))
    )}
  </svg>
);

export const GiayThuCongVuongSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="18" y="18" width="84" height="84" fill="#FB923C" stroke="#C2410C" strokeWidth="3" />
    <line x1="18" y1="18" x2="102" y2="102" stroke="#FED7AA" strokeWidth="2" strokeDasharray="5 4" />
    <line x1="102" y1="18" x2="18" y2="102" stroke="#FED7AA" strokeWidth="2" strokeDasharray="5 4" />
    <rect x="30" y="30" width="60" height="60" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6" />
  </svg>
);

export const KhungAnhVuongSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="18" y="18" width="84" height="84" fill="#B45309" stroke="#78350F" strokeWidth="3" />
    <rect x="28" y="28" width="64" height="64" fill="#BAE6FD" stroke="#FDE68A" strokeWidth="2" />
    <circle cx="44" cy="44" r="7" fill="#FACC15" />
    <polygon points="28,92 52,58 72,92" fill="#22C55E" />
    <polygon points="54,92 74,64 92,92" fill="#15803D" />
  </svg>
);

export const OCuaSoVuongSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="18" y="18" width="84" height="84" fill="#92400E" stroke="#451A03" strokeWidth="3" />
    <rect x="26" y="26" width="30" height="30" fill="#BAE6FD" stroke="#78350F" strokeWidth="2" />
    <rect x="64" y="26" width="30" height="30" fill="#BAE6FD" stroke="#78350F" strokeWidth="2" />
    <rect x="26" y="64" width="30" height="30" fill="#BAE6FD" stroke="#78350F" strokeWidth="2" />
    <rect x="64" y="64" width="30" height="30" fill="#BAE6FD" stroke="#78350F" strokeWidth="2" />
    <line x1="30" y1="36" x2="40" y2="30" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="68" y1="36" x2="78" y2="30" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const ThamVuongSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="18" y="18" width="84" height="84" rx="4" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="3" />
    <rect x="28" y="28" width="64" height="64" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="2" />
    <rect x="40" y="40" width="40" height="40" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2" />
    <circle cx="60" cy="60" r="10" fill="#FEF08A" />
  </svg>
);

// ============================================================================
// 6. HÌNH PHẲNG 2D - HÌNH TAM GIÁC (STRICTLY FLAT 3-SIDED TRIANGLES)
// ============================================================================

export const ThuocEKeSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => {
  const uid = useId();
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
      <defs>
        <linearGradient id={`${uid}-r`} x1="20" y1="20" x2="104" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <polygon points="20,18 20,102 104,102" fill={`url(#${uid}-r)`} stroke="#B45309" strokeWidth="2.8" strokeLinejoin="round" />
      <polygon points="35,44 35,88 79,88" fill="#FFFFFF" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 91 L31 91 L31 102" stroke="#78350F" strokeWidth="1.8" />
      {[30, 42, 54, 66, 78].map((y) => (
        <line key={y} x1="20" y1={y} x2="28" y2={y} stroke="#78350F" strokeWidth="1.8" />
      ))}
      {[42, 54, 66, 78, 90].map((x) => (
        <line key={x} x1={x} y1="102" x2={x} y2="94" stroke="#78350F" strokeWidth="1.8" />
      ))}
    </svg>
  );
};

export const LaCoTamGiacSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <line x1="22" y1="16" x2="22" y2="106" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="22" cy="15" r="4.5" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
    <polygon points="25,22 104,50 25,78" fill="#EF4444" stroke="#991B1B" strokeWidth="2.8" strokeLinejoin="round" />
    <polygon points="48,38 51,46 59,46 53,51 55,59 48,54 41,59 43,51 37,46 45,46" fill="#FACC15" />
  </svg>
);

export const BienBaoTamGiacSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <polygon points="60,16 106,98 14,98" fill="#EF4444" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
    <polygon points="60,30 94,90 26,90" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round" />
    <rect x="56.5" y="47" width="7" height="24" rx="3.5" fill="#1E293B" />
    <circle cx="60" cy="80" r="4.2" fill="#1E293B" />
  </svg>
);

export const MiengPizzaSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <polygon points="60,16 104,98 16,98" fill="#FDE047" stroke="#B45309" strokeWidth="2.8" strokeLinejoin="round" />
    <polygon points="16,98 104,98 99,86 21,86" fill="#D97706" stroke="#92400E" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="60" cy="48" r="7" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
    <circle cx="44" cy="72" r="7" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
    <circle cx="76" cy="72" r="7" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5" />
    <circle cx="60" cy="74" r="3.5" fill="#22C55E" />
  </svg>
);

export const BanhSandwichSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <polygon points="60,20 104,96 16,96" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
    <polygon points="60,34 90,86 30,86" fill="#FFFBEB" />
    <path d="M22 96 H98" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
    <path d="M26 91 H94" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const KhanQuangDoSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <polygon points="12,30 108,30 60,96" fill="#EF4444" stroke="#991B1B" strokeWidth="3" strokeLinejoin="round" />
    <line x1="20" y1="36" x2="100" y2="36" stroke="#FCA5A5" strokeWidth="2" strokeDasharray="6 4" />
  </svg>
);

export const CanhBuomSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <line x1="26" y1="16" x2="26" y2="104" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
    <polygon points="30,20 102,94 30,94" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
    <polygon points="30,52 72,94 30,94" fill="#38BDF8" opacity="0.35" />
    <polygon points="30,74 50,94 30,94" fill="#F43F5E" opacity="0.65" />
  </svg>
);

export const MocTreoAoSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <path d="M60 40 V30 C60 20, 72 18, 72 26" stroke="#64748B" strokeWidth="4" strokeLinecap="round" fill="none" />
    <polygon points="60,40 106,92 14,92" fill="#FEF3C7" stroke="#D97706" strokeWidth="5" strokeLinejoin="round" />
  </svg>
);

// ============================================================================
// 7. HÌNH PHẲNG 2D - HÌNH CHỮ NHẬT (STRICTLY FLAT ELONGATED RECTANGLES)
// ============================================================================

export const BangLopHocSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="8" y="28" width="104" height="64" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="3" />
    <rect x="15" y="35" width="90" height="50" fill="#15803D" stroke="#14532D" strokeWidth="2" />
    <line x1="26" y1="50" x2="72" y2="50" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
    <line x1="26" y1="62" x2="58" y2="62" stroke="#FEF08A" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
    <rect x="78" y="79" width="16" height="4" rx="1.5" fill="#FFFFFF" />
  </svg>
);

export const BiaQuyenVoSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="26" y="12" width="68" height="96" rx="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />
    <rect x="26" y="12" width="10" height="96" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
    <rect x="45" y="28" width="38" height="24" rx="2" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
    <line x1="51" y1="36" x2="77" y2="36" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
    <line x1="51" y1="44" x2="71" y2="44" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const CanhCuaSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="30" y="10" width="60" height="100" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="3" />
    <rect x="38" y="18" width="44" height="36" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
    <rect x="38" y="62" width="44" height="38" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
    <circle cx="80" cy="60" r="4.5" fill="#FEF08A" stroke="#78350F" strokeWidth="1.8" />
  </svg>
);

export const PhongBiThuSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="10" y="30" width="100" height="60" rx="4" fill="#FFFBEB" stroke="#0284C7" strokeWidth="3" />
    <polyline points="12,32 60,64 108,32" fill="none" stroke="#0284C7" strokeWidth="2.6" strokeLinejoin="round" />
    <line x1="12" y1="88" x2="46" y2="56" stroke="#93C5FD" strokeWidth="2" />
    <line x1="108" y1="88" x2="74" y2="56" stroke="#93C5FD" strokeWidth="2" />
    <rect x="86" y="40" width="14" height="12" fill="#FB7185" stroke="#BE123C" strokeWidth="1.4" />
  </svg>
);

export const ManHinhTiViSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="8" y="26" width="104" height="62" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
    <rect x="15" y="33" width="90" height="48" rx="2" fill="#38BDF8" />
    <path d="M22 40 L44 40 L26 75 L22 75 Z" fill="#FFFFFF" opacity="0.35" />
    <rect x="52" y="88" width="16" height="8" fill="#475569" />
    <rect x="38" y="96" width="44" height="5" rx="2.5" fill="#334155" />
  </svg>
);

export const ToLichSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="24" y="14" width="72" height="92" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="3" />
    <rect x="24" y="14" width="72" height="22" rx="3" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
    <circle cx="42" cy="25" r="3" fill="#FFFFFF" />
    <circle cx="78" cy="25" r="3" fill="#FFFFFF" />
    <text x="60" y="76" textAnchor="middle" fontSize="32" fontWeight="900" fill="#1E293B" fontFamily="sans-serif">
      15
    </text>
  </svg>
);

export const ThuocKeThangSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="8" y="42" width="104" height="36" rx="3" fill="#FDE047" stroke="#B45309" strokeWidth="2.8" />
    {[18, 28, 38, 48, 58, 68, 78, 88, 98, 106].map((x, idx) => (
      <line key={x} x1={x} y1="42" x2={x} y2={idx % 2 === 0 ? 58 : 52} stroke="#78350F" strokeWidth="2" />
    ))}
  </svg>
);

export const ThamChuiChanSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="10" y="30" width="100" height="60" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="3" />
    <rect x="18" y="38" width="84" height="44" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2" strokeDasharray="5 4" />
    <line x1="28" y1="54" x2="92" y2="54" stroke="#78350F" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
    <line x1="28" y1="66" x2="92" y2="66" stroke="#78350F" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
  </svg>
);

export const BucTranhChuNhatSvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="10" y="28" width="100" height="64" fill="#92400E" stroke="#451A03" strokeWidth="3" />
    <rect x="18" y="36" width="84" height="48" fill="#BAE6FD" stroke="#FDE68A" strokeWidth="2" />
    <circle cx="34" cy="49" r="6" fill="#FACC15" />
    <polygon points="18,84 48,54 74,84" fill="#22C55E" />
    <polygon points="56,84 80,58 102,84" fill="#15803D" />
  </svg>
);

export const ToTienGiaySvg: React.FC<SvgProps> = ({ className = 'w-28 h-28 sm:w-32 sm:h-32' }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} drop-shadow-sm select-none`}>
    <rect x="10" y="32" width="100" height="56" rx="3" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
    <rect x="17" y="39" width="86" height="42" fill="#BBF7D0" stroke="#16A34A" strokeWidth="1.8" />
    <circle cx="60" cy="60" r="14" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
    <circle cx="28" cy="48" r="4" fill="#16A34A" />
    <circle cx="92" cy="72" r="4" fill="#16A34A" />
  </svg>
);

// ============================================================================
// VISUAL DISPATCHER & POST-ANSWER SHAPE CLASSIFICATION HELPER
// ============================================================================

export function renderShapeVisualForOption(
  label: string,
  index?: number,
  className = 'w-28 h-28 sm:w-32 sm:h-32'
): React.ReactNode {
  const norm = (label || '').toLowerCase();

  // --- 3D CUBES (KHỐI LẬP PHƯƠNG) ---
  if (norm.includes('xúc xắc') || norm.includes('súc xắc') || norm.includes('súc sắc')) {
    return <ConXucXacSvg className={className} />;
  }
  if (norm.includes('rubik') || norm.includes('ru-bích') || norm.includes('ru bích')) {
    return <KhoiRubikSvg className={className} />;
  }
  if (norm.includes('khối gỗ') || norm.includes('thùng gỗ')) {
    return <KhoiGoLapPhuongSvg className={className} />;
  }
  if (norm.includes('đá lạnh') || norm.includes('viên đá')) {
    return <VienDaLanhSvg className={className} />;
  }
  if (norm.includes('hộp quà') && (norm.includes('chữ nhật') || norm.includes('dài'))) {
    return <HopQuaChuNhat3DSvg className={className} />;
  }
  if (norm.includes('hộp quà')) {
    return <HopQuaLapPhuongSvg className={className} />;
  }

  // --- 3D RECTANGULAR PRISMS (KHỐI HỘP CHỮ NHẬT) ---
  if (norm.includes('tủ lạnh') || norm.includes('tu lanh')) {
    return <ChiecTuLanh3DSvg className={className} />;
  }
  if (norm.includes('hộp sữa tươi') || norm.includes('sữa tươi')) {
    return <HopSuaTuoi3DSvg className={className} />;
  }
  if (norm.includes('hộp bút')) {
    return <HopBut3DSvg className={className} />;
  }
  if (norm.includes('khăn giấy')) {
    return <HopKhanGiay3DSvg className={className} />;
  }
  if (norm.includes('gạch xây')) {
    return <VienGach3DSvg className={className} />;
  }
  if (norm.includes('đựng giày') || norm.includes('hộp giày')) {
    return <HopDungGiay3DSvg className={className} />;
  }
  if (norm.includes('sách giáo khoa') || norm.includes('cuốn sách')) {
    return <QuyenSachDay3DSvg className={className} />;
  }

  // --- 3D SPHERES / CYLINDERS / CONES ---
  if (norm.includes('bóng rổ')) {
    return <QuaBongRoSvg className={className} />;
  }
  if (norm.includes('bóng tennis')) {
    return <QuaBongTennisSvg className={className} />;
  }
  if (norm.includes('bóng đá') || norm.includes('quả bóng')) {
    return <QuaBongDaSvg className={className} />;
  }
  if (norm.includes('quả cam')) {
    return <QuaCamSvg className={className} />;
  }
  if (norm.includes('dưa hấu')) {
    return <QuaDuaHauSvg className={className} />;
  }
  if (norm.includes('sữa bột') || norm.includes('lon sữa')) {
    return <HopSuaBotSvg className={className} />;
  }
  if (norm.includes('trống')) {
    return <ChiecTrong3DSvg className={className} />;
  }
  if (norm.includes('chiếc cốc') || norm.includes('cái cốc') || norm.includes('ly nước')) {
    return <ChiecCoc3DSvg className={className} />;
  }
  if (norm.includes('ốc quế') || norm.includes('hình nón')) {
    return <OcQueSvg className={className} />;
  }

  // --- FLAT 2D CIRCLES (HÌNH TRÒN) ---
  if (norm.includes('đồng hồ')) {
    return <DongHoTronSvg className={className} />;
  }
  if (norm.includes('bánh xe')) {
    return <BanhXeDapSvg className={className} />;
  }
  if (norm.includes('đĩa cd') || norm.includes('đĩa nhạc')) {
    return <DiaCDSvg className={className} />;
  }
  if (norm.includes('đồng xu')) {
    return <DongXuSvg className={className} />;
  }
  if (norm.includes('bánh quy')) {
    return <BanhQuyTronSvg className={className} />;
  }
  if (norm.includes('cúc áo')) {
    return <CucAoTronSvg className={className} />;
  }
  if (norm.includes('vòng hoa')) {
    return <VongHoaTronSvg className={className} />;
  }
  if (norm.includes('đĩa sứ') || norm.includes('đĩa tròn') || norm.includes('mặt đĩa') || norm.includes('hình tròn cam')) {
    return <DiaSuTronSvg className={className} />;
  }

  // --- FLAT 2D SQUARES (HÌNH VUÔNG) ---
  if (norm.includes('khăn tay') || norm.includes('khăn mùi xoa')) {
    return <KhanTayVuongSvg className={className} />;
  }
  if (norm.includes('gạch hoa') || norm.includes('gạch lát')) {
    return <GachHoaVuongSvg className={className} />;
  }
  if (norm.includes('bánh chưng')) {
    return <BanhChungVuongSvg className={className} />;
  }
  if (norm.includes('cờ vua')) {
    return <BanCoVuaSvg className={className} />;
  }
  if (norm.includes('giấy gấp') || norm.includes('giấy thủ công') || norm.includes('origami')) {
    return <GiayThuCongVuongSvg className={className} />;
  }
  if (norm.includes('khung ảnh')) {
    return <KhungAnhVuongSvg className={className} />;
  }
  if (norm.includes('cửa sổ')) {
    return <OCuaSoVuongSvg className={className} />;
  }
  if (norm.includes('thảm vuông') || norm.includes('tấm thảm vuông')) {
    return <ThamVuongSvg className={className} />;
  }

  // --- FLAT 2D TRIANGLES (HÌNH TAM GIÁC) ---
  if (norm.includes('ê ke') || norm.includes('ê-ke')) {
    return <ThuocEKeSvg className={className} />;
  }
  if (norm.includes('lá cờ') || norm.includes('cờ lệnh') || norm.includes('cờ đuôi')) {
    return <LaCoTamGiacSvg className={className} />;
  }
  if (norm.includes('biển báo')) {
    return <BienBaoTamGiacSvg className={className} />;
  }
  if (norm.includes('pi-da') || norm.includes('pizza')) {
    return <MiengPizzaSvg className={className} />;
  }
  if (norm.includes('san-uých') || norm.includes('sandwich')) {
    return <BanhSandwichSvg className={className} />;
  }
  if (norm.includes('khăn quàng')) {
    return <KhanQuangDoSvg className={className} />;
  }
  if (norm.includes('cánh buồm')) {
    return <CanhBuomSvg className={className} />;
  }
  if (norm.includes('móc treo')) {
    return <MocTreoAoSvg className={className} />;
  }

  // --- FLAT 2D RECTANGLES (HÌNH CHỮ NHẬT) ---
  if (norm.includes('bảng xanh') || norm.includes('bảng lớp') || norm.includes('bảng đen')) {
    return <BangLopHocSvg className={className} />;
  }
  if (norm.includes('quyển vở') || norm.includes('bìa vở')) {
    return <BiaQuyenVoSvg className={className} />;
  }
  if (norm.includes('cánh cửa')) {
    return <CanhCuaSvg className={className} />;
  }
  if (norm.includes('phong bì')) {
    return <PhongBiThuSvg className={className} />;
  }
  if (norm.includes('ti vi') || norm.includes('tivi')) {
    return <ManHinhTiViSvg className={className} />;
  }
  if (norm.includes('tờ lịch')) {
    return <ToLichSvg className={className} />;
  }
  if (norm.includes('thước kẻ')) {
    return <ThuocKeThangSvg className={className} />;
  }
  if (norm.includes('thảm chùi chân')) {
    return <ThamChuiChanSvg className={className} />;
  }
  if (norm.includes('bức tranh')) {
    return <BucTranhChuNhatSvg className={className} />;
  }
  if (norm.includes('tiền giấy')) {
    return <ToTienGiaySvg className={className} />;
  }

  // Legacy index fallback kept safe
  if (index === 0 && norm.includes('xắc')) {
    return <ConXucXacSvg className={className} />;
  }

  return null;
}

/**
 * Returns a clean, pedagogically accurate shape/solid classification label
 * to reveal ONLY AFTER the student has submitted an answer.
 */
export function getShapeClassificationForOption(label: string, explicitShape?: string): string {
  if (explicitShape) {
    const s = explicitShape.trim();
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  const norm = (label || '').toLowerCase();

  // 3D Cubes
  if (
    norm.includes('xúc xắc') ||
    norm.includes('súc xắc') ||
    norm.includes('súc sắc') ||
    norm.includes('rubik') ||
    norm.includes('ru-bích') ||
    norm.includes('khối gỗ') ||
    norm.includes('thùng gỗ') ||
    norm.includes('đá lạnh') ||
    norm.includes('viên đá') ||
    (norm.includes('hộp quà') && !norm.includes('chữ nhật') && !norm.includes('dài'))
  ) {
    return 'Khối lập phương';
  }

  // 3D Rectangular Prisms
  if (
    norm.includes('tủ lạnh') ||
    norm.includes('sữa tươi') ||
    norm.includes('hộp bút') ||
    norm.includes('khăn giấy') ||
    norm.includes('gạch xây') ||
    norm.includes('đựng giày') ||
    norm.includes('sách giáo khoa') ||
    (norm.includes('hộp quà') && (norm.includes('chữ nhật') || norm.includes('dài')))
  ) {
    return 'Khối hộp chữ nhật';
  }

  // 3D Spheres
  if (
    norm.includes('bóng đá') ||
    norm.includes('bóng rổ') ||
    norm.includes('bóng tennis') ||
    norm.includes('quả bóng') ||
    norm.includes('quả cam') ||
    norm.includes('dưa hấu')
  ) {
    return 'Hình cầu (khối tròn)';
  }

  // 3D Cylinders
  if (norm.includes('sữa bột') || norm.includes('lon sữa') || norm.includes('trống') || norm.includes('chiếc cốc') || norm.includes('cái cốc')) {
    return 'Hình trụ';
  }

  // 3D Cones
  if (norm.includes('ốc quế') || norm.includes('hình nón')) {
    return 'Hình nón';
  }

  // Flat 2D Shapes
  if (
    norm.includes('ê ke') ||
    norm.includes('ê-ke') ||
    norm.includes('lá cờ') ||
    norm.includes('cờ lệnh') ||
    norm.includes('biển báo') ||
    norm.includes('pizza') ||
    norm.includes('pi-da') ||
    norm.includes('san-uých') ||
    norm.includes('khăn quàng') ||
    norm.includes('cánh buồm') ||
    norm.includes('móc treo')
  ) {
    return 'Hình phẳng – Tam giác';
  }

  if (
    norm.includes('đĩa cd') ||
    norm.includes('đồng xu') ||
    norm.includes('đĩa sứ') ||
    norm.includes('đĩa tròn') ||
    norm.includes('mặt đĩa') ||
    norm.includes('đồng hồ') ||
    norm.includes('bánh xe') ||
    norm.includes('bánh quy') ||
    norm.includes('cúc áo') ||
    norm.includes('vòng hoa') ||
    norm.includes('hình tròn')
  ) {
    return 'Hình phẳng – Tròn';
  }

  if (
    norm.includes('khăn tay') ||
    norm.includes('gạch hoa') ||
    norm.includes('gạch lát') ||
    norm.includes('bánh chưng') ||
    norm.includes('cờ vua') ||
    norm.includes('giấy gấp') ||
    norm.includes('giấy thủ công') ||
    norm.includes('khung ảnh') ||
    norm.includes('cửa sổ') ||
    norm.includes('thảm vuông')
  ) {
    return 'Hình phẳng – Vuông';
  }

  if (
    norm.includes('bảng') ||
    norm.includes('quyển vở') ||
    norm.includes('cánh cửa') ||
    norm.includes('phong bì') ||
    norm.includes('ti vi') ||
    norm.includes('tờ lịch') ||
    norm.includes('thước kẻ') ||
    norm.includes('thảm chùi chân') ||
    norm.includes('bức tranh') ||
    norm.includes('tiền giấy')
  ) {
    return 'Hình phẳng – Chữ nhật';
  }

  return '';
}

// ============================================================================
// CANONICAL GEOMETRIC SHAPE / SOLID OPTION ICONS (UNIFORM COLOR - NO COLOR CLUE)
// ============================================================================

export type CanonicalShapeKey =
  | 'square'
  | 'circle'
  | 'triangle'
  | 'rectangle'
  | 'cube'
  | 'rectangular_prism';

/**
 * Maps a Vietnamese shape/solid answer option string to its canonical geometric icon.
 * Returns null for non-shape statement options (e.g., comparison sentences or count digits).
 */
export function detectCanonicalShapeKey(optionText: string): CanonicalShapeKey | null {
  const norm = (optionText || '').trim().toLowerCase();
  if (!norm) return null;
  // Ignore long sentence options or counting options like "2 hình vuông" or "Viên xúc xắc là..."
  if (/^\d+/.test(norm) || norm.includes(' và ') || norm.includes('cả hai') || norm.includes(' là ')) {
    return null;
  }
  if (norm.includes('khối lập phương')) return 'cube';
  if (norm.includes('khối hộp chữ nhật')) return 'rectangular_prism';
  if (norm.includes('hình vuông')) return 'square';
  if (norm.includes('hình tròn')) return 'circle';
  if (norm.includes('hình tam giác')) return 'triangle';
  if (norm.includes('hình chữ nhật')) return 'rectangle';
  return null;
}

/**
 * Pure geometric shape/solid icons using ONE uniform vibrant palette across all options
 * so students cannot guess the right answer by matching colors.
 */
export const CanonicalShapeOptionIcon: React.FC<{
  shapeKey: CanonicalShapeKey;
  className?: string;
}> = ({ shapeKey, className = 'w-16 h-16 sm:w-20 sm:h-20' }) => {
  switch (shapeKey) {
    case 'square':
      return (
        <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} select-none`} aria-hidden="true">
          <rect
            x="18"
            y="18"
            width="74"
            height="74"
            rx="3"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} select-none`} aria-hidden="true">
          <circle
            cx="55"
            cy="55"
            r="39"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="4"
          />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} select-none`} aria-hidden="true">
          <polygon
            points="55,14 98,92 12,92"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} select-none`} aria-hidden="true">
          <rect
            x="10"
            y="29"
            width="90"
            height="52"
            rx="3"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cube':
      return (
        <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} select-none`} aria-hidden="true">
          {/* Top equal square face */}
          <polygon
            points="55,14 92,34 55,54 18,34"
            fill="#BAE6FD"
            stroke="#0369A1"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Left equal square face */}
          <polygon
            points="18,34 55,54 55,94 18,74"
            fill="#0284C7"
            stroke="#0369A1"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Right equal square face */}
          <polygon
            points="55,54 92,34 92,74 55,94"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rectangular_prism':
      return (
        <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} select-none`} aria-hidden="true">
          {/* Clearly elongated 3D rectangular prism */}
          {/* Top face */}
          <polygon
            points="10,48 70,24 100,38 40,62"
            fill="#BAE6FD"
            stroke="#0369A1"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Short left face */}
          <polygon
            points="10,48 40,62 40,88 10,74"
            fill="#0284C7"
            stroke="#0369A1"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Long front-right face */}
          <polygon
            points="40,62 100,38 100,64 40,88"
            fill="#38BDF8"
            stroke="#0369A1"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

