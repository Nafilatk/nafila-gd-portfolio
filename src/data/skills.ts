import { siFigma, type SimpleIcon } from "simple-icons";

export interface SkillTool {
  name: string;
  monogram: string | null;
  brandIcon: SimpleIcon | null;
  iconType: "adobe" | "canva" | "capcut" | null;
}

export const skills: SkillTool[] = [
  { name: "Adobe Photoshop", monogram: "Ps", brandIcon: null, iconType: "adobe" },
  { name: "Adobe Illustrator", monogram: "Ai", brandIcon: null, iconType: "adobe" },
  { name: "Figma", monogram: null, brandIcon: siFigma, iconType: null },
  { name: "Canva", monogram: null, brandIcon: null, iconType: "canva" },
  { name: "Adobe Lightroom", monogram: "Lr", brandIcon: null, iconType: "adobe" },
  { name: "CapCut", monogram: null, brandIcon: null, iconType: "capcut" },
];
