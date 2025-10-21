import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface QuickActionCardProps {
  href: string;
  icon: LucideIcon;
  label: string;
  bgColor: string;
  hoverBgColor: string;
  iconBgColor: string;
  textColor: string;
}

export function QuickActionCard({
  href,
  icon: Icon,
  label,
  bgColor,
  hoverBgColor,
  iconBgColor,
  textColor
}: QuickActionCardProps) {
  return (
    <Link 
      href={href} 
      className={`flex flex-col items-center p-4 rounded-xl ${bgColor} ${hoverBgColor} transition-colors group`}
    >
      <div className={`p-3 ${iconBgColor} rounded-xl text-white group-hover:scale-110 transition-transform`}>
        <Icon size={20} />
      </div>
      <span className={`text-base font-medium ${textColor} mt-2 text-center`}>
        {label}
      </span>
    </Link>
  );
}