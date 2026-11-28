import {
  Compass,
  Handshake,
  Megaphone,
  PhoneCall,
  Repeat,
  Tag,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { SystemKey } from "@/lib/types";

/** One icon per system, shared by the welcome screen, question tracker and results. */
export const SYSTEM_ICONS: Record<SystemKey, LucideIcon> = {
  owner: Compass,
  offer: Tag,
  customer: Users,
  marketing: Megaphone,
  leads: PhoneCall,
  sales: Handshake,
  delivery: Wrench,
  retention: Repeat,
};
