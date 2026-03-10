import { useThemeStore } from "@/store/useThemeStore";
import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useThemeStore();
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            onClick={toggleTheme}
          >
            {/* {theme === "light" ?  : <Moon />} */}
            <Sun />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => toggleTheme("light")}>
            <Sun className="mr-2" />
            Light
          </DropdownMenuItem>
            <DropdownMenuItem onClick={() => toggleTheme("dark")}>
            <Moon className="mr-2" />
            Dark
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => toggleTheme("system")}>
            <Monitor className="mr-2" />
            System
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default ThemeSwitcher;
