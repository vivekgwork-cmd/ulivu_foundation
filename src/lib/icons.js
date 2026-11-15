import {
  FaTree,
  FaRecycle,
  FaBullhorn,
  FaChalkboardTeacher,
  FaFlask,
  FaSeedling,
  FaHandsHelping,
  FaWater,
} from "react-icons/fa";
import { PiBinocularsFill, PiTreeStructureFill, PiGraphFill, PiLeafFill, PiButterflyFill } from "react-icons/pi";

// Content files reference icons by name so editors can pick one from a dropdown in the CMS.
// Keep this list in sync with the `icon` select options in public/admin/config.yml.
export const ICONS = {
  tree: FaTree,
  recycle: FaRecycle,
  binoculars: PiBinocularsFill,
  megaphone: FaBullhorn,
  teach: FaChalkboardTeacher,
  flask: FaFlask,
  seedling: FaSeedling,
  hands: FaHandsHelping,
  water: FaWater,
  web: PiGraphFill,
  systems: PiTreeStructureFill,
  leaf: PiLeafFill,
  symbiosis: PiButterflyFill,
};

export function getIcon(name) {
  return ICONS[name] || FaSeedling;
}
