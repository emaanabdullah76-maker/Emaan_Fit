import React from 'react';
import type { AnatomicalView, MuscleRegionId, MuscleTargetShare } from '../data/exerciseAnatomy';
import { resolveBuiltInExerciseAnatomy } from '../data/exerciseAnatomy';

export interface OnFigurePercentageCallout {
  region: MuscleRegionId;
  label: string;
  percentage: number;
  isPrimary: boolean;
}

interface MuscleAnatomySvgProps {
  view: AnatomicalView;
  primaryRegions: MuscleRegionId[];
  secondaryRegions?: MuscleRegionId[];
  callouts?: OnFigurePercentageCallout[];
  className?: string;
  compact?: boolean;
  ariaLabel?: string;
}

// Crisp, high-contrast anatomical palette
const COLORS = {
  // Body baseline: clear athletic slate silhouette
  bodyFill: '#f1f5f9', // slate-100
  bodyStroke: '#475569', // slate-600 for sharp boundary
  contourStroke: '#94a3b8', // slate-400 for muscle separations
  
  // Neutral inactive muscles
  neutralFill: '#e2e8f0', // slate-200
  neutralStroke: '#cbd5e1', // slate-300
  
  // Secondary muscles: vibrant mint / seafoam
  secondaryFill: '#6ee7b7', // emerald-300
  secondaryStroke: '#059669', // emerald-600
  secondaryText: '#064e3b',
  
  // Primary target muscles: deep radiant athletic emerald
  primaryFill: '#059669', // emerald-600
  primaryStroke: '#064e3b', // emerald-950
  primaryGlow: '#34d399',
  primaryText: '#ffffff'
};

// Anchors for callout badges on front view
const FRONT_CALLOUT_COORDS: Partial<Record<MuscleRegionId, { x: number; y: number }>> = {
  traps: { x: 110, y: 55 },
  upperChest: { x: 110, y: 71 },
  midChest: { x: 110, y: 84 },
  lowerChest: { x: 110, y: 97 },
  frontDelts: { x: 64, y: 76 },
  sideDelts: { x: 48, y: 76 },
  biceps: { x: 52, y: 108 },
  forearms: { x: 42, y: 150 },
  abs: { x: 110, y: 128 },
  obliques: { x: 80, y: 132 },
  quads: { x: 110, y: 206 },
  calves: { x: 86, y: 270 }
};

// Anchors for callout badges on back view
const BACK_CALLOUT_COORDS: Partial<Record<MuscleRegionId, { x: number; y: number }>> = {
  traps: { x: 110, y: 66 },
  rearDelts: { x: 64, y: 76 },
  sideDelts: { x: 48, y: 76 },
  midBack: { x: 110, y: 98 },
  lats: { x: 82, y: 118 },
  lowerBack: { x: 110, y: 134 },
  triceps: { x: 52, y: 108 },
  forearms: { x: 42, y: 150 },
  glutes: { x: 110, y: 166 },
  hamstrings: { x: 110, y: 208 },
  calves: { x: 86, y: 270 }
};

export const MuscleAnatomySvg: React.FC<MuscleAnatomySvgProps> = ({
  view,
  primaryRegions,
  secondaryRegions = [],
  callouts = [],
  className = '',
  compact = false,
  ariaLabel
}) => {
  const primarySet = new Set(primaryRegions);
  const secondarySet = new Set(secondaryRegions);

  const styleFor = (region: MuscleRegionId) => {
    if (primarySet.has(region)) {
      return {
        fill: COLORS.primaryFill,
        stroke: COLORS.primaryStroke,
        strokeWidth: compact ? 1.5 : 1.35,
        filter: compact ? undefined : 'url(#primary-glow)'
      };
    }
    if (secondarySet.has(region)) {
      return {
        fill: COLORS.secondaryFill,
        stroke: COLORS.secondaryStroke,
        strokeWidth: compact ? 1.2 : 1.1
      };
    }
    return {
      fill: COLORS.neutralFill,
      stroke: COLORS.neutralStroke,
      strokeWidth: compact ? 0.7 : 0.65
    };
  };

  const renderMuscle = (region: MuscleRegionId, paths: string[]) => {
    const s = styleFor(region);
    return (
      <g key={region}>
        {paths.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth={s.strokeWidth}
            strokeLinejoin="round"
            strokeLinecap="round"
            style={s.filter ? { filter: s.filter } : undefined}
          />
        ))}
      </g>
    );
  };

  // Determine active callouts matching this view
  const coordsMap = view === 'front' ? FRONT_CALLOUT_COORDS : BACK_CALLOUT_COORDS;
  const visibleCallouts = callouts.filter(
    (c) => coordsMap[c.region] && (primarySet.has(c.region) || secondarySet.has(c.region))
  );

  return (
    <svg
      viewBox="0 0 220 340"
      role="img"
      aria-label={ariaLabel || `Anatomical ${view} body illustration`}
      className={className}
    >
      <defs>
        {!compact && (
          <filter id="primary-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor={COLORS.primaryGlow} floodOpacity="0.4" />
          </filter>
        )}
      </defs>

      {/* Muscular Human Body Silhouette Base */}
      <g
        fill={COLORS.bodyFill}
        stroke={COLORS.bodyStroke}
        strokeWidth={compact ? 1.6 : 1.4}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Head & Neck */}
        <ellipse cx="110" cy="24" rx="14.5" ry="17" />
        <path d="M101 38 L99 50 L121 50 L119 38 Z" />

        {/* Athletic Torso, Shoulders, Arms, and Legs Contour */}
        <path
          d="
            M99 49
            L75 60
            C61 63 54 71 52 84
            L45 126
            L36 168
            C34 176 37 183 41 184
            C45 184 48 178 49 170
            L58 130
            L68 96
            L73 125
            L76 154
            L74 185
            L77 236
            L82 288
            L85 322
            C85 328 96 329 98 322
            L102 285
            L105 236
            L108 188
            L112 188
            L115 236
            L118 285
            L122 322
            C124 329 135 328 135 322
            L138 288
            L143 236
            L146 185
            L144 154
            L147 125
            L152 96
            L162 130
            L171 170
            C172 178 175 184 179 184
            C183 183 186 176 184 168
            L175 126
            L168 84
            C166 71 159 63 145 60
            L121 49
            Z
          "
        />
      </g>

      {/* Internal Anatomical Skeleton & Contour Guide Lines */}
      <g stroke={COLORS.contourStroke} strokeWidth="0.75" fill="none" strokeLinecap="round">
        {view === 'front' ? (
          <>
            {/* Clavicles */}
            <path d="M98 52 Q110 55 122 52" />
            <path d="M97 53 Q85 55 77 62" />
            <path d="M123 53 Q135 55 143 62" />
            {/* Sternum line */}
            <path d="M110 65 L110 102" strokeDasharray="1 1" />
            {/* Linea Alba abdominal midline */}
            <path d="M110 106 L110 168" strokeDasharray="2 1.5" />
            {/* Knee caps */}
            <circle cx="91" cy="237" r="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.8" />
            <circle cx="129" cy="237" r="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.8" />
          </>
        ) : (
          <>
            {/* Spine furrow */}
            <path d="M110 52 L110 148" strokeDasharray="2 2" strokeWidth="0.8" />
            {/* Scapula subtle arcs */}
            <path d="M85 78 C89 88 88 98 83 103" />
            <path d="M135 78 C131 88 132 98 137 103" />
            {/* Glute crease */}
            <path d="M110 152 L110 186" strokeWidth="1.2" stroke="#64748b" />
            {/* Knee pit creases */}
            <path d="M84 237 Q91 240 98 237" strokeWidth="0.8" />
            <path d="M122 237 Q129 240 136 237" strokeWidth="0.8" />
          </>
        )}
      </g>

      {/* Precise Muscular Region Layers */}
      {view === 'front' ? (
        <g>
          {/* Upper Traps */}
          {renderMuscle('traps', [
            'M99 49 L77 61 L93 65 L103 55 Z',
            'M121 49 L143 61 L127 65 L117 55 Z'
          ])}

          {/* Front & Side Deltoids */}
          {renderMuscle('sideDelts', [
            'M65 65 C56 68 53 77 54 90 L61 90 C61 79 63 71 68 67 Z',
            'M155 65 C164 68 167 77 166 90 L159 90 C159 79 157 71 152 67 Z'
          ])}
          {renderMuscle('frontDelts', [
            'M74 62 C67 65 62 74 62 88 L72 90 C74 79 76 70 79 64 Z',
            'M146 62 C153 65 158 74 158 88 L148 90 C146 79 144 70 141 64 Z'
          ])}

          {/* Chest Heads: Upper / Mid / Lower */}
          {renderMuscle('upperChest', [
            'M79 65 L108 65 L108 77 L75 76 C75 71 77 67 79 65 Z',
            'M141 65 L112 65 L112 77 L145 76 C145 71 143 67 141 65 Z'
          ])}
          {renderMuscle('midChest', [
            'M74 77 L108 78 L108 92 L76 91 C73 86 73 81 74 77 Z',
            'M146 77 L112 78 L112 92 L144 91 C147 86 147 81 146 77 Z'
          ])}
          {renderMuscle('lowerChest', [
            'M78 92 L108 93 L108 103 C96 105 83 101 78 92 Z',
            'M142 92 L112 93 L112 103 C124 105 137 101 142 92 Z'
          ])}

          {/* Biceps */}
          {renderMuscle('biceps', [
            'M54 91 L66 91 L64 123 C60 128 52 127 50 120 Z',
            'M166 91 L154 91 L156 123 C160 128 168 127 170 120 Z'
          ])}

          {/* Forearms */}
          {renderMuscle('forearms', [
            'M48 129 L58 131 L48 168 L40 166 Z',
            'M172 129 L162 131 L172 168 L180 166 Z'
          ])}

          {/* Obliques */}
          {renderMuscle('obliques', [
            'M76 106 L93 110 L93 158 L78 152 C75 136 74 120 76 106 Z',
            'M144 106 L127 110 L127 158 L142 152 C145 136 146 120 144 106 Z'
          ])}

          {/* Rectus Abdominis 8-pack */}
          {renderMuscle('abs', [
            'M96 106 L108 106 L108 119 L96 119 Z',
            'M112 106 L124 106 L124 119 L112 119 Z',
            'M96 121 L108 121 L108 134 L96 134 Z',
            'M112 121 L124 121 L124 134 L112 134 Z',
            'M96 136 L108 136 L108 149 L97 149 Z',
            'M112 136 L124 136 L123 149 L112 149 Z',
            'M98 151 L108 151 L108 169 L101 164 Z',
            'M112 151 L122 151 L119 164 L112 169 Z'
          ])}

          {/* Quadriceps (Vastus Lateralis + Rectus Femoris + Teardrop Medialis) */}
          {renderMuscle('quads', [
            'M78 176 L92 178 L90 232 C84 233 79 224 77 206 Z',
            'M93 178 L104 185 L103 231 C98 234 93 234 91 230 Z',
            'M142 176 L128 178 L130 232 C136 233 141 224 143 206 Z',
            'M127 178 L116 185 L117 231 C122 234 127 234 129 230 Z'
          ])}

          {/* Calves (Anterior/Lateral edge) */}
          {renderMuscle('calves', [
            'M81 246 C78 260 80 278 84 290 L89 288 L88 248 Z',
            'M139 246 C142 260 140 278 136 290 L131 288 L132 248 Z'
          ])}
        </g>
      ) : (
        <g>
          {/* Back Traps (Upper & Diamond Rhomboid Extension) */}
          {renderMuscle('traps', [
            'M99 49 L77 61 L96 78 L110 92 L124 78 L143 61 L121 49 L110 54 Z'
          ])}

          {/* Rear & Side Delts */}
          {renderMuscle('sideDelts', [
            'M65 65 C56 68 53 77 54 90 L61 90 C61 79 63 71 68 67 Z',
            'M155 65 C164 68 167 77 166 90 L159 90 C159 79 157 71 152 67 Z'
          ])}
          {renderMuscle('rearDelts', [
            'M75 62 C67 65 63 75 63 88 L76 86 C78 76 79 69 78 63 Z',
            'M145 62 C153 65 157 75 157 88 L144 86 C142 76 141 69 142 63 Z'
          ])}

          {/* Middle Back (Rhomboids & Mid Traps) */}
          {renderMuscle('midBack', [
            'M85 75 L108 93 L108 112 L84 104 Z',
            'M135 75 L112 93 L112 112 L136 104 Z'
          ])}

          {/* Latissimus Dorsi (Lats) */}
          {renderMuscle('lats', [
            'M73 89 L83 92 L85 106 L94 114 L92 141 L80 135 C74 119 71 103 73 89 Z',
            'M147 89 L137 92 L135 106 L126 114 L128 141 L140 135 C146 119 149 103 147 89 Z'
          ])}

          {/* Lower Back (Erector Spinae) */}
          {renderMuscle('lowerBack', [
            'M95 113 L108 113 L108 145 L93 143 Z',
            'M112 113 L125 113 L127 143 L112 145 Z'
          ])}

          {/* Triceps (Long, Lateral, and Medial Heads) */}
          {renderMuscle('triceps', [
            'M54 91 L66 91 L64 124 C59 128 52 126 50 119 Z',
            'M166 91 L154 91 L156 124 C161 128 168 126 170 119 Z'
          ])}

          {/* Forearms */}
          {renderMuscle('forearms', [
            'M48 129 L58 131 L48 168 L40 166 Z',
            'M172 129 L162 131 L172 168 L180 166 Z'
          ])}

          {/* Glutes */}
          {renderMuscle('glutes', [
            'M78 147 C89 145 101 148 108 153 L107 180 C95 184 82 181 76 171 Z',
            'M142 147 C131 145 119 148 112 153 L113 180 C125 184 138 181 144 171 Z'
          ])}

          {/* Hamstrings (Biceps Femoris + Semitendinosus) */}
          {renderMuscle('hamstrings', [
            'M78 182 L106 184 L103 232 C95 235 84 234 79 226 Z',
            'M142 182 L114 184 L117 232 C125 235 136 234 141 226 Z'
          ])}

          {/* Calves (Gastrocnemius Medial & Lateral Heads) */}
          {renderMuscle('calves', [
            'M81 244 C86 241 98 242 103 247 L101 286 C96 293 88 293 83 285 Z',
            'M139 244 C134 241 122 242 117 247 L119 286 C124 293 132 293 137 285 Z'
          ])}
        </g>
      )}

      {/* On-Figure Target Activation Percentage Badges */}
      {!compact && visibleCallouts.length > 0 && (
        <g className="on-figure-callouts">
          {visibleCallouts.map((callout) => {
            const coords = coordsMap[callout.region];
            if (!coords) return null;
            const isPrimary = callout.isPrimary;
            const pillW = 34;
            const pillH = 16;
            const pillX = coords.x - pillW / 2;
            const pillY = coords.y - pillH / 2;

            return (
              <g key={callout.region} className="cursor-default select-none pointer-events-none">
                {/* High-visibility pill badge with drop shadow */}
                <rect
                  x={pillX}
                  y={pillY}
                  width={pillW}
                  height={pillH}
                  rx="8"
                  fill={isPrimary ? '#047857' : '#ffffff'}
                  stroke={isPrimary ? '#ffffff' : '#059669'}
                  strokeWidth="1.5"
                  className="shadow-sm"
                />
                <text
                  x={coords.x}
                  y={coords.y + 3.8}
                  textAnchor="middle"
                  fill={isPrimary ? '#ffffff' : '#047857'}
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="system-ui, -apple-system, sans-serif"
                >
                  {callout.percentage}%
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
};

interface CustomExerciseGenericIconProps {
  className?: string;
}

export const CustomExerciseGenericIcon: React.FC<CustomExerciseGenericIconProps> = ({
  className = ''
}) => (
  <svg
    viewBox="0 0 64 64"
    role="img"
    aria-label="Custom exercise icon"
    className={className}
    fill="none"
  >
    <rect x="4" y="4" width="56" height="56" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
    <g stroke="#475569" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 25v14" />
      <path d="M21 21v22" />
      <path d="M43 21v22" />
      <path d="M48 25v14" />
      <path d="M21 32h22" />
    </g>
  </svg>
);

interface ExerciseTargetThumbnailProps {
  exerciseName: string;
  isCustom?: boolean;
  size?: 'sm' | 'md';
  showPercentageBadge?: boolean;
}

export const ExerciseTargetThumbnail: React.FC<ExerciseTargetThumbnailProps> = ({
  exerciseName,
  isCustom = false,
  size = 'sm',
  showPercentageBadge = true
}) => {
  const anatomy = resolveBuiltInExerciseAnatomy(exerciseName, isCustom);
  const frameClass =
    size === 'md'
      ? 'w-14 h-16 rounded-xl bg-slate-50 ring-1 ring-slate-200/90 flex items-center justify-center p-1 shrink-0 relative'
      : 'w-11 h-14 rounded-xl bg-slate-50 ring-1 ring-slate-200/90 flex items-center justify-center p-0.5 shrink-0 relative';

  if (!anatomy) {
    return (
      <div className={frameClass}>
        <CustomExerciseGenericIcon className="w-full h-full" />
      </div>
    );
  }

  const secondaryRegions = anatomy.secondaryMuscles.flatMap((s) => s.regions);

  return (
    <div className={frameClass}>
      <MuscleAnatomySvg
        view={anatomy.view}
        primaryRegions={anatomy.primaryRegions}
        secondaryRegions={secondaryRegions}
        compact={true}
        className="w-full h-full"
        ariaLabel={`${anatomy.canonicalName} targets ${anatomy.primaryTargetLabel}`}
      />
      {/* High-contrast percentage badge showing primary target share */}
      {showPercentageBadge && (
        <span
          className="absolute -top-1 -right-1 px-1 py-0.2 rounded-md bg-emerald-600 text-white font-black text-[9px] leading-tight shadow-xs ring-1 ring-white"
          title={`Primary Target: ${anatomy.primaryPercentage}%`}
        >
          {anatomy.primaryPercentage}%
        </span>
      )}
    </div>
  );
};
