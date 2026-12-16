import {
  BatteryCharging,
  Box,
  Cpu,
  HardDrive,
  Headphones,
  Keyboard,
  MemoryStick,
  Network,
  Plug,
  Server,
  SlidersHorizontal,
  Video,
  Wifi,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  'fa-server': Server,
  'fa-network-wired': Network,
  'fa-sliders': SlidersHorizontal,
  'fa-plug': Plug,
  'fa-wifi': Wifi,
  'fa-hard-drive': HardDrive,
  'fa-memory': MemoryStick,
  'fa-bolt': Zap,
  'fa-keyboard': Keyboard,
  'fa-headset': Headphones,
  'fa-video': Video,
  'fa-battery-full': BatteryCharging,
  'fa-microchip': Cpu,
  'fa-box': Box,
} as const;

export function ProductIcon({
  icon,
  className = 'w-7 h-7',
}: {
  icon?: string;
  className?: string;
}) {
  const IconComponent =
    ICON_MAP[(icon ?? 'fa-microchip') as keyof typeof ICON_MAP] ?? Cpu;
  return <IconComponent className={className} />;
}
