import type { EquipmentKey, MuscleLabelKey } from './exerciseAnatomyTranslations';

export type MuscleRegionId =
  | 'upperChest'
  | 'midChest'
  | 'lowerChest'
  | 'frontDelts'
  | 'sideDelts'
  | 'rearDelts'
  | 'traps'
  | 'lats'
  | 'midBack'
  | 'lowerBack'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves';

export type AnatomicalView = 'front' | 'back';

export interface SecondaryMuscleSpec {
  label: MuscleLabelKey;
  percentage: number;
  regions: MuscleRegionId[];
}

export interface BuiltInExerciseAnatomy {
  canonicalName: string;
  view: AnatomicalView;
  primaryGroup: MuscleLabelKey;
  primaryTargetLabel: MuscleLabelKey;
  primaryPercentage: number;
  primaryRegions: MuscleRegionId[];
  secondaryMuscles: SecondaryMuscleSpec[];
  equipment: EquipmentKey;
  description: string;
}

export interface MuscleTargetShare {
  label: MuscleLabelKey;
  percentage: number;
  isPrimary: boolean;
  regions: MuscleRegionId[];
}

export function getMuscleTargetBreakdown(anatomy: BuiltInExerciseAnatomy): MuscleTargetShare[] {
  return [
    {
      label: anatomy.primaryTargetLabel,
      percentage: anatomy.primaryPercentage,
      isPrimary: true,
      regions: anatomy.primaryRegions
    },
    ...anatomy.secondaryMuscles.map((s) => ({
      label: s.label,
      percentage: s.percentage,
      isPrimary: false,
      regions: s.regions
    }))
  ].sort((a, b) => b.percentage - a.percentage);
}

const REGISTRY: BuiltInExerciseAnatomy[] = [
  // CHEST
  {
    canonicalName: 'Bench Press',
    view: 'front',
    primaryGroup: 'Chest',
    primaryTargetLabel: 'Mid Chest',
    primaryPercentage: 65,
    primaryRegions: ['midChest', 'upperChest', 'lowerChest'],
    secondaryMuscles: [
      { label: 'Triceps', percentage: 20, regions: ['triceps'] },
      { label: 'Front Deltoids', percentage: 15, regions: ['frontDelts'] }
    ],
    equipment: 'Barbell & Flat Bench',
    description:
      'Lower the barbell with control to mid-chest level and press upward while keeping shoulder blades anchored.'
  },
  {
    canonicalName: 'Incline Bench Press',
    view: 'front',
    primaryGroup: 'Chest',
    primaryTargetLabel: 'Upper Chest',
    primaryPercentage: 60,
    primaryRegions: ['upperChest'],
    secondaryMuscles: [
      { label: 'Front Deltoids', percentage: 25, regions: ['frontDelts'] },
      { label: 'Triceps', percentage: 15, regions: ['triceps'] }
    ],
    equipment: 'Barbell & Incline Bench',
    description:
      'Set the bench at 30–45° to emphasize the upper clavicular chest fibers as you press vertically.'
  },
  {
    canonicalName: 'Decline Bench Press',
    view: 'front',
    primaryGroup: 'Chest',
    primaryTargetLabel: 'Lower Chest',
    primaryPercentage: 70,
    primaryRegions: ['lowerChest'],
    secondaryMuscles: [
      { label: 'Triceps', percentage: 20, regions: ['triceps'] },
      { label: 'Front Deltoids', percentage: 10, regions: ['frontDelts'] }
    ],
    equipment: 'Barbell & Decline Bench',
    description:
      'Press along a slight downward bench angle to focus tension on the lower sternal pectorals.'
  },
  {
    canonicalName: 'Dumbbell Fly',
    view: 'front',
    primaryGroup: 'Chest',
    primaryTargetLabel: 'Mid Chest',
    primaryPercentage: 80,
    primaryRegions: ['midChest', 'upperChest'],
    secondaryMuscles: [{ label: 'Front Deltoids', percentage: 20, regions: ['frontDelts'] }],
    equipment: 'Dumbbells & Bench',
    description:
      'Open arms in a wide arc with softly bent elbows to stretch the chest, then squeeze dumbbells back together.'
  },
  {
    canonicalName: 'Cable Crossover',
    view: 'front',
    primaryGroup: 'Chest',
    primaryTargetLabel: 'Lower & Inner Chest',
    primaryPercentage: 75,
    primaryRegions: ['lowerChest', 'midChest'],
    secondaryMuscles: [{ label: 'Front Deltoids', percentage: 25, regions: ['frontDelts'] }],
    equipment: 'Cable Machine',
    description:
      'Draw the cables downward and across the midline in a smooth arc for continuous chest contraction.'
  },
  {
    canonicalName: 'Chest Press Machine',
    view: 'front',
    primaryGroup: 'Chest',
    primaryTargetLabel: 'Mid Chest',
    primaryPercentage: 70,
    primaryRegions: ['midChest'],
    secondaryMuscles: [
      { label: 'Triceps', percentage: 20, regions: ['triceps'] },
      { label: 'Front Deltoids', percentage: 10, regions: ['frontDelts'] }
    ],
    equipment: 'Chest Press Machine',
    description:
      'Press handles forward along a guided path while keeping your back flat against the pad.'
  },
  {
    canonicalName: 'Push-Ups',
    view: 'front',
    primaryGroup: 'Chest',
    primaryTargetLabel: 'Mid Chest',
    primaryPercentage: 60,
    primaryRegions: ['midChest', 'lowerChest'],
    secondaryMuscles: [
      { label: 'Triceps', percentage: 20, regions: ['triceps'] },
      { label: 'Front Deltoids', percentage: 10, regions: ['frontDelts'] },
      { label: 'Abdominals', percentage: 10, regions: ['abs'] }
    ],
    equipment: 'Bodyweight',
    description:
      'Maintain a rigid plank line and lower your chest toward the floor before pressing back up.'
  },

  // BACK
  {
    canonicalName: 'Lat Pulldown',
    view: 'back',
    primaryGroup: 'Back',
    primaryTargetLabel: 'Latissimus Dorsi',
    primaryPercentage: 65,
    primaryRegions: ['lats'],
    secondaryMuscles: [
      { label: 'Middle Back', percentage: 20, regions: ['midBack'] },
      { label: 'Biceps', percentage: 15, regions: ['biceps'] }
    ],
    equipment: 'Lat Pulldown Machine',
    description:
      'Pull the bar smoothly down toward your upper chest by driving elbows down toward your sides.'
  },
  {
    canonicalName: 'Barbell Row',
    view: 'back',
    primaryGroup: 'Back',
    primaryTargetLabel: 'Middle Back',
    primaryPercentage: 55,
    primaryRegions: ['midBack', 'lats'],
    secondaryMuscles: [
      { label: 'Latissimus Dorsi', percentage: 20, regions: ['lats'] },
      { label: 'Biceps', percentage: 15, regions: ['biceps'] },
      { label: 'Lower Back', percentage: 10, regions: ['lowerBack'] }
    ],
    equipment: 'Barbell',
    description:
      'Hinge at the hips with a neutral spine and row the barbell toward your lower ribs.'
  },
  {
    canonicalName: 'Seated Cable Row',
    view: 'back',
    primaryGroup: 'Back',
    primaryTargetLabel: 'Middle Back',
    primaryPercentage: 60,
    primaryRegions: ['midBack'],
    secondaryMuscles: [
      { label: 'Latissimus Dorsi', percentage: 20, regions: ['lats'] },
      { label: 'Rear Deltoids', percentage: 10, regions: ['rearDelts'] },
      { label: 'Biceps', percentage: 10, regions: ['biceps'] }
    ],
    equipment: 'Cable Machine',
    description:
      'Sit tall and pull the handle toward your midsection, squeezing your shoulder blades together.'
  },
  {
    canonicalName: 'Pull-Ups',
    view: 'back',
    primaryGroup: 'Back',
    primaryTargetLabel: 'Latissimus Dorsi',
    primaryPercentage: 65,
    primaryRegions: ['lats'],
    secondaryMuscles: [
      { label: 'Middle Back', percentage: 15, regions: ['midBack'] },
      { label: 'Biceps', percentage: 15, regions: ['biceps'] },
      { label: 'Forearms', percentage: 5, regions: ['forearms'] }
    ],
    equipment: 'Pull-Up Bar',
    description:
      'Hang with an overhand grip and pull your chest up toward the bar through full shoulder extension.'
  },
  {
    canonicalName: 'Single-Arm Dumbbell Row',
    view: 'back',
    primaryGroup: 'Back',
    primaryTargetLabel: 'Latissimus Dorsi',
    primaryPercentage: 70,
    primaryRegions: ['lats'],
    secondaryMuscles: [
      { label: 'Middle Back', percentage: 15, regions: ['midBack'] },
      { label: 'Biceps', percentage: 15, regions: ['biceps'] }
    ],
    equipment: 'Dumbbell',
    description:
      'Brace one hand on a bench and pull the dumbbell back toward your hip to isolate each lat.'
  },
  {
    canonicalName: 'Deadlift',
    view: 'back',
    primaryGroup: 'Back',
    primaryTargetLabel: 'Lower Back & Posterior Chain',
    primaryPercentage: 50,
    primaryRegions: ['lowerBack', 'glutes', 'hamstrings'],
    secondaryMuscles: [
      { label: 'Glutes', percentage: 25, regions: ['glutes'] },
      { label: 'Hamstrings', percentage: 15, regions: ['hamstrings'] },
      { label: 'Upper Back & Traps', percentage: 10, regions: ['traps'] }
    ],
    equipment: 'Barbell',
    description:
      'Drive through your feet while keeping the barbell close and your spine braced from floor to lockout.'
  },

  // SHOULDERS
  {
    canonicalName: 'Overhead Press',
    view: 'front',
    primaryGroup: 'Shoulders',
    primaryTargetLabel: 'Front Deltoids',
    primaryPercentage: 60,
    primaryRegions: ['frontDelts'],
    secondaryMuscles: [
      { label: 'Side Deltoids', percentage: 20, regions: ['sideDelts'] },
      { label: 'Triceps', percentage: 20, regions: ['triceps'] }
    ],
    equipment: 'Barbell',
    description:
      'Press the barbell overhead from shoulder height while keeping ribs tucked and core braced.'
  },
  {
    canonicalName: 'Dumbbell Lateral Raise',
    view: 'front',
    primaryGroup: 'Shoulders',
    primaryTargetLabel: 'Side Deltoids',
    primaryPercentage: 80,
    primaryRegions: ['sideDelts'],
    secondaryMuscles: [{ label: 'Upper Back & Traps', percentage: 20, regions: ['traps'] }],
    equipment: 'Dumbbells',
    description:
      'Raise dumbbells out to your sides to shoulder level with slight elbow bend to build shoulder width.'
  },
  {
    canonicalName: 'Face Pull',
    view: 'back',
    primaryGroup: 'Shoulders',
    primaryTargetLabel: 'Rear Deltoids',
    primaryPercentage: 60,
    primaryRegions: ['rearDelts'],
    secondaryMuscles: [
      { label: 'Upper Back & Traps', percentage: 25, regions: ['traps'] },
      { label: 'Middle Back', percentage: 15, regions: ['midBack'] }
    ],
    equipment: 'Cable Machine',
    description:
      'Pull the rope attachment toward your forehead with elbows high and externally rotated.'
  },
  {
    canonicalName: 'Arnold Press',
    view: 'front',
    primaryGroup: 'Shoulders',
    primaryTargetLabel: 'Front & Side Deltoids',
    primaryPercentage: 65,
    primaryRegions: ['frontDelts', 'sideDelts'],
    secondaryMuscles: [
      { label: 'Triceps', percentage: 20, regions: ['triceps'] },
      { label: 'Upper Chest', percentage: 15, regions: ['upperChest'] }
    ],
    equipment: 'Dumbbells',
    description:
      'Rotate palms from facing you at the bottom to facing forward overhead for complete deltoid engagement.'
  },
  {
    canonicalName: 'Rear Delt Fly',
    view: 'back',
    primaryGroup: 'Shoulders',
    primaryTargetLabel: 'Rear Deltoids',
    primaryPercentage: 80,
    primaryRegions: ['rearDelts'],
    secondaryMuscles: [{ label: 'Middle Back', percentage: 20, regions: ['midBack'] }],
    equipment: 'Dumbbells',
    description:
      'Hinge forward and sweep arms outward to target the posterior shoulder heads without momentum.'
  },

  // BICEPS
  {
    canonicalName: 'Barbell Curl',
    view: 'front',
    primaryGroup: 'Biceps',
    primaryTargetLabel: 'Biceps',
    primaryPercentage: 85,
    primaryRegions: ['biceps'],
    secondaryMuscles: [{ label: 'Forearms', percentage: 15, regions: ['forearms'] }],
    equipment: 'Barbell',
    description:
      'Keep elbows fixed at your sides and curl the bar smoothly through full bicep contraction.'
  },
  {
    canonicalName: 'Dumbbell Hammer Curl',
    view: 'front',
    primaryGroup: 'Biceps',
    primaryTargetLabel: 'Brachialis & Forearms',
    primaryPercentage: 65,
    primaryRegions: ['biceps', 'forearms'],
    secondaryMuscles: [{ label: 'Biceps', percentage: 35, regions: ['biceps'] }],
    equipment: 'Dumbbells',
    description:
      'Curl dumbbells with a neutral palms-facing grip to strengthen the biceps, brachialis, and forearms.'
  },
  {
    canonicalName: 'Incline Dumbbell Curl',
    view: 'front',
    primaryGroup: 'Biceps',
    primaryTargetLabel: 'Biceps Long Head',
    primaryPercentage: 85,
    primaryRegions: ['biceps'],
    secondaryMuscles: [{ label: 'Forearms', percentage: 15, regions: ['forearms'] }],
    equipment: 'Dumbbells & Bench',
    description:
      'Curl from a reclined incline bench so the arms hang behind the torso for a deeper bicep stretch.'
  },
  {
    canonicalName: 'Cable Curl',
    view: 'front',
    primaryGroup: 'Biceps',
    primaryTargetLabel: 'Biceps',
    primaryPercentage: 85,
    primaryRegions: ['biceps'],
    secondaryMuscles: [{ label: 'Forearms', percentage: 15, regions: ['forearms'] }],
    equipment: 'Cable Machine',
    description:
      'Curl the low-pulley attachment upward while maintaining constant cable tension throughout each rep.'
  },

  // TRICEPS
  {
    canonicalName: 'Tricep Pushdown',
    view: 'back',
    primaryGroup: 'Triceps',
    primaryTargetLabel: 'Triceps',
    primaryPercentage: 85,
    primaryRegions: ['triceps'],
    secondaryMuscles: [{ label: 'Forearms', percentage: 15, regions: ['forearms'] }],
    equipment: 'Cable Machine',
    description:
      'Keep upper arms locked to your sides and extend elbows downward until arms are straight.'
  },
  {
    canonicalName: 'Overhead Tricep Extension',
    view: 'back',
    primaryGroup: 'Triceps',
    primaryTargetLabel: 'Triceps Long Head',
    primaryPercentage: 85,
    primaryRegions: ['triceps'],
    secondaryMuscles: [{ label: 'Forearms', percentage: 15, regions: ['forearms'] }],
    equipment: 'Dumbbell',
    description:
      'Lower the weight behind your head with elbows pointing up, then extend fully to target the long head.'
  },
  {
    canonicalName: 'Skull Crushers',
    view: 'back',
    primaryGroup: 'Triceps',
    primaryTargetLabel: 'Triceps',
    primaryPercentage: 85,
    primaryRegions: ['triceps'],
    secondaryMuscles: [{ label: 'Forearms', percentage: 15, regions: ['forearms'] }],
    equipment: 'EZ-Bar & Bench',
    description:
      'Lie flat and bend only at the elbows to lower the bar near your forehead before extending cleanly.'
  },
  {
    canonicalName: 'Dips',
    view: 'back',
    primaryGroup: 'Triceps',
    primaryTargetLabel: 'Triceps',
    primaryPercentage: 65,
    primaryRegions: ['triceps'],
    secondaryMuscles: [
      { label: 'Lower Chest', percentage: 25, regions: ['lowerChest'] },
      { label: 'Front Deltoids', percentage: 10, regions: ['frontDelts'] }
    ],
    equipment: 'Dip Station',
    description:
      'Stay relatively upright between parallel bars as you lower and press back up to emphasize triceps.'
  },

  // LEGS
  {
    canonicalName: 'Squat',
    view: 'front',
    primaryGroup: 'Legs',
    primaryTargetLabel: 'Quadriceps & Glutes',
    primaryPercentage: 65,
    primaryRegions: ['quads', 'glutes'],
    secondaryMuscles: [
      { label: 'Hamstrings', percentage: 20, regions: ['hamstrings'] },
      { label: 'Lower Back', percentage: 15, regions: ['lowerBack'] }
    ],
    equipment: 'Barbell & Squat Rack',
    description:
      'Sit hips back and down until thighs reach parallel, then drive evenly through midfoot to stand.'
  },
  {
    canonicalName: 'Leg Press',
    view: 'front',
    primaryGroup: 'Legs',
    primaryTargetLabel: 'Quadriceps',
    primaryPercentage: 70,
    primaryRegions: ['quads'],
    secondaryMuscles: [
      { label: 'Glutes', percentage: 20, regions: ['glutes'] },
      { label: 'Hamstrings', percentage: 10, regions: ['hamstrings'] }
    ],
    equipment: 'Leg Press Machine',
    description:
      'Lower the sled with control while keeping hips planted on the seat, then press without locking knees.'
  },
  {
    canonicalName: 'Romanian Deadlift',
    view: 'back',
    primaryGroup: 'Legs',
    primaryTargetLabel: 'Hamstrings',
    primaryPercentage: 65,
    primaryRegions: ['hamstrings'],
    secondaryMuscles: [
      { label: 'Glutes', percentage: 25, regions: ['glutes'] },
      { label: 'Lower Back', percentage: 10, regions: ['lowerBack'] }
    ],
    equipment: 'Barbell',
    description:
      'Push hips backward with soft knees until you feel a deep hamstring stretch, then hinge forward.'
  },
  {
    canonicalName: 'Leg Curl',
    view: 'back',
    primaryGroup: 'Legs',
    primaryTargetLabel: 'Hamstrings',
    primaryPercentage: 85,
    primaryRegions: ['hamstrings'],
    secondaryMuscles: [{ label: 'Calves', percentage: 15, regions: ['calves'] }],
    equipment: 'Leg Curl Machine',
    description:
      'Flex the knees smoothly against the roller pad to isolate the hamstring muscles at full contraction.'
  },
  {
    canonicalName: 'Leg Extension',
    view: 'front',
    primaryGroup: 'Legs',
    primaryTargetLabel: 'Quadriceps',
    primaryPercentage: 90,
    primaryRegions: ['quads'],
    secondaryMuscles: [{ label: 'Hamstrings', percentage: 10, regions: ['hamstrings'] }],
    equipment: 'Leg Extension Machine',
    description:
      'Extend your knees upward in a controlled arc and pause briefly at the top to isolate the quads.'
  },
  {
    canonicalName: 'Calf Raise',
    view: 'back',
    primaryGroup: 'Legs',
    primaryTargetLabel: 'Calves',
    primaryPercentage: 90,
    primaryRegions: ['calves'],
    secondaryMuscles: [{ label: 'Hamstrings', percentage: 10, regions: ['hamstrings'] }],
    equipment: 'Calf Raise Machine',
    description:
      'Lower heels below the platform for a full stretch, then rise onto the balls of your feet.'
  },
  {
    canonicalName: 'Lunges',
    view: 'front',
    primaryGroup: 'Legs',
    primaryTargetLabel: 'Quadriceps & Glutes',
    primaryPercentage: 65,
    primaryRegions: ['quads', 'glutes'],
    secondaryMuscles: [
      { label: 'Hamstrings', percentage: 20, regions: ['hamstrings'] },
      { label: 'Calves', percentage: 15, regions: ['calves'] }
    ],
    equipment: 'Bodyweight / Dumbbells',
    description:
      'Step forward into a balanced split stance, lower the back knee smoothly, and push back to stand.'
  },

  // ABS
  {
    canonicalName: 'Crunches',
    view: 'front',
    primaryGroup: 'Abs',
    primaryTargetLabel: 'Abdominals',
    primaryPercentage: 80,
    primaryRegions: ['abs'],
    secondaryMuscles: [{ label: 'Obliques', percentage: 20, regions: ['obliques'] }],
    equipment: 'Exercise Mat',
    description:
      'Curl your upper torso gently toward your pelvis by contracting your abdominals without pulling on the neck.'
  },
  {
    canonicalName: 'Plank',
    view: 'front',
    primaryGroup: 'Abs',
    primaryTargetLabel: 'Abdominals',
    primaryPercentage: 65,
    primaryRegions: ['abs'],
    secondaryMuscles: [
      { label: 'Obliques', percentage: 20, regions: ['obliques'] },
      { label: 'Lower Back', percentage: 15, regions: ['lowerBack'] }
    ],
    equipment: 'Exercise Mat',
    description:
      'Hold a straight body line on your forearms while bracing the abs and glutes steadily.'
  },
  {
    canonicalName: 'Hanging Leg Raise',
    view: 'front',
    primaryGroup: 'Abs',
    primaryTargetLabel: 'Lower Abdominals',
    primaryPercentage: 75,
    primaryRegions: ['abs'],
    secondaryMuscles: [
      { label: 'Obliques', percentage: 15, regions: ['obliques'] },
      { label: 'Forearms', percentage: 10, regions: ['forearms'] }
    ],
    equipment: 'Pull-Up Bar',
    description:
      'Hang steadily and curl your pelvis and legs upward with minimal body swing.'
  },
  {
    canonicalName: 'Cable Crunch',
    view: 'front',
    primaryGroup: 'Abs',
    primaryTargetLabel: 'Abdominals',
    primaryPercentage: 80,
    primaryRegions: ['abs'],
    secondaryMuscles: [{ label: 'Obliques', percentage: 20, regions: ['obliques'] }],
    equipment: 'Cable Machine',
    description:
      'Kneel below the pulley and flex your spine downward against cable resistance using your abs.'
  },
  {
    canonicalName: 'Russian Twist',
    view: 'front',
    primaryGroup: 'Abs',
    primaryTargetLabel: 'Obliques',
    primaryPercentage: 75,
    primaryRegions: ['obliques'],
    secondaryMuscles: [{ label: 'Abdominals', percentage: 25, regions: ['abs'] }],
    equipment: 'Exercise Mat',
    description:
      'Lean back slightly with braced core and rotate your torso smoothly from side to side.'
  },

  // FOREARMS
  {
    canonicalName: 'Wrist Curl',
    view: 'front',
    primaryGroup: 'Forearms',
    primaryTargetLabel: 'Forearms',
    primaryPercentage: 85,
    primaryRegions: ['forearms'],
    secondaryMuscles: [{ label: 'Biceps', percentage: 15, regions: ['biceps'] }],
    equipment: 'Dumbbells',
    description:
      'Rest forearms on your thighs or bench and curl wrists upward through a slow full range.'
  },
  {
    canonicalName: 'Reverse Barbell Curl',
    view: 'front',
    primaryGroup: 'Forearms',
    primaryTargetLabel: 'Forearms',
    primaryPercentage: 70,
    primaryRegions: ['forearms'],
    secondaryMuscles: [{ label: 'Biceps', percentage: 30, regions: ['biceps'] }],
    equipment: 'Barbell',
    description:
      'Grip the bar palms-down and curl with fixed elbows to strengthen the forearm extensors.'
  },
  {
    canonicalName: 'Farmer Walk',
    view: 'front',
    primaryGroup: 'Forearms',
    primaryTargetLabel: 'Forearms',
    primaryPercentage: 60,
    primaryRegions: ['forearms'],
    secondaryMuscles: [
      { label: 'Upper Back & Traps', percentage: 25, regions: ['traps'] },
      { label: 'Abdominals', percentage: 15, regions: ['abs'] }
    ],
    equipment: 'Dumbbells',
    description:
      'Walk tall with heavy dumbbells at your sides, keeping shoulders packed and grip steady.'
  },

  // FULL BODY
  {
    canonicalName: 'Kettlebell Swing',
    view: 'back',
    primaryGroup: 'Full Body',
    primaryTargetLabel: 'Full Body Posterior',
    primaryPercentage: 60,
    primaryRegions: ['glutes', 'hamstrings'],
    secondaryMuscles: [
      { label: 'Lower Back', percentage: 25, regions: ['lowerBack'] },
      { label: 'Front Deltoids', percentage: 15, regions: ['frontDelts'] }
    ],
    equipment: 'Kettlebell',
    description:
      'Explode through a crisp hip hinge to swing the kettlebell to chest height without squatting it up.'
  },
  {
    canonicalName: 'Clean and Press',
    view: 'front',
    primaryGroup: 'Full Body',
    primaryTargetLabel: 'Full Body',
    primaryPercentage: 55,
    primaryRegions: ['quads', 'frontDelts', 'sideDelts'],
    secondaryMuscles: [
      { label: 'Upper Back & Traps', percentage: 25, regions: ['traps'] },
      { label: 'Triceps', percentage: 20, regions: ['triceps'] }
    ],
    equipment: 'Barbell',
    description:
      'Clean the barbell explosively to your shoulders and press cleanly overhead in one coordinated lift.'
  },
  {
    canonicalName: 'Burpees',
    view: 'front',
    primaryGroup: 'Full Body',
    primaryTargetLabel: 'Full Body',
    primaryPercentage: 50,
    primaryRegions: ['quads', 'midChest', 'abs'],
    secondaryMuscles: [
      { label: 'Front Deltoids', percentage: 25, regions: ['frontDelts'] },
      { label: 'Triceps', percentage: 25, regions: ['triceps'] }
    ],
    equipment: 'Bodyweight',
    description:
      'Drop smoothly to a plank, snap feet forward, and jump vertically for full-body conditioning.'
  },
  {
    canonicalName: 'Thrusters',
    view: 'front',
    primaryGroup: 'Full Body',
    primaryTargetLabel: 'Full Body',
    primaryPercentage: 55,
    primaryRegions: ['quads', 'frontDelts'],
    secondaryMuscles: [
      { label: 'Front Deltoids', percentage: 25, regions: ['frontDelts'] },
      { label: 'Triceps', percentage: 20, regions: ['triceps'] }
    ],
    equipment: 'Barbell',
    description:
      'Combine a front squat directly into an overhead press in one fluid upward drive.'
  }
];

const ALIASES: Record<string, string> = {
  'squats': 'Squat',
  'leg curls': 'Leg Curl',
  'calf raises': 'Calf Raise',
  'lateral raises': 'Dumbbell Lateral Raise',
  'lateral raise': 'Dumbbell Lateral Raise',
  'bicep curls': 'Barbell Curl',
  'bicep curl': 'Barbell Curl',
  'triceps pushdown': 'Tricep Pushdown',
  'seated row': 'Seated Cable Row',
  'push ups': 'Push-Ups',
  'pushups': 'Push-Ups',
  'pull ups': 'Pull-Ups',
  'pullups': 'Pull-Ups'
};

const BY_NAME = new Map<string, BuiltInExerciseAnatomy>();
for (const entry of REGISTRY) {
  BY_NAME.set(entry.canonicalName.trim().toLowerCase(), entry);
}

/**
 * Single centralized resolver for built-in exercise anatomy metadata.
 * Strictly returns null for user-created custom exercises (`isCustom === true`).
 */
export function resolveBuiltInExerciseAnatomy(
  exerciseName: string,
  isCustom?: boolean
): BuiltInExerciseAnatomy | null {
  if (isCustom) return null;
  const key = exerciseName.trim().toLowerCase();
  const direct = BY_NAME.get(key);
  if (direct) return direct;
  const aliasTarget = ALIASES[key];
  if (aliasTarget) {
    return BY_NAME.get(aliasTarget.toLowerCase()) || null;
  }
  return null;
}

export function getAllBuiltInAnatomyEntries(): BuiltInExerciseAnatomy[] {
  return REGISTRY;
}
