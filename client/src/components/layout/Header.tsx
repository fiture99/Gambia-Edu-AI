import { Bell, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export default function Header({ title = "Classroom AI", subtitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-primary text-primary-foreground shadow-md transition-all duration-200">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          {/* Mobile menu trigger - visual only for now */}
          <Button variant="ghost" size="icon" className="md:hidden text-primary-foreground/80 hover:text-white hover:bg-white/10">
            <Menu className="h-6 w-6" />
          </Button>
          
          <div className="flex flex-col">
            <h1 className="text-lg font-bold leading-none tracking-tight font-heading">
              {title}
            </h1>
            {subtitle && (
              <span className="text-xs text-primary-foreground/80 font-medium mt-0.5">
                {subtitle}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-primary-foreground/80 hover:text-white hover:bg-white/10">
            <Bell className="h-5 w-5" />
          </Button>
          <Avatar className="h-8 w-8 border-2 border-white/20">
            <AvatarImage src="https://github.com/shadcn.png" alt="@teacher" />
            <AvatarFallback>TC</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
