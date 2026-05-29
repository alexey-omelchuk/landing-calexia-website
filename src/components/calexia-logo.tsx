import { cn } from "@/lib/utils";
import Image from "next/image";

const CalexiaLogo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center select-none", className)}>
    <Image
      src="https://calexia.es/images/webp/iconCalexia.webp"
      alt="CalexIA Logo"
      width={40}
      height={40}
      className="mr-3"
    />
    <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-violet-500 text-transparent bg-clip-text text-glow">
      CALEXIA
    </h1>
  </div>
);

export default CalexiaLogo;
