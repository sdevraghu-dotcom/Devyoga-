
export enum PoseCategory {
  STANDING = "Standing Poses",
  FORWARD_BENDS = "Forward Bends",
  SEATED_TWISTS_HIP_OPENERS = "Seated, Twists, and Hip Openers",
  INVERSIONS = "Inversions",
  BACKBENDS = "Backbends",
  RECLINING_SUPINE = "Reclining / Supine Poses",
  PRONE = "Prone Poses",
  ARM_BALANCES_CORE = "Arm Balances and Core",
  OTHER = "Other Poses and Variations",
}

export interface YogaPose {
  sanskritName: string;
  englishName: string;
  category: PoseCategory;
}
