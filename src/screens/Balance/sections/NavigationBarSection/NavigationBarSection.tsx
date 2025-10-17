import React from "react";
import { Avatar, AvatarFallback } from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { User } from "../../../../types/api";

const navigationItems = [
  {
    icon: "/home.svg",
    label: "Home",
    isActive: false,
  },
  {
    icon: "/insert-chart.svg",
    label: "Analytics",
    isActive: false,
  },
  {
    icon: "/payments.svg",
    label: "Revenue",
    isActive: true,
  },
  {
    icon: "/group.svg",
    label: "CRM",
    isActive: false,
  },
  {
    icon: "/widgets.svg",
    label: "Apps",
    isActive: false,
  },
];

interface NavigationBarSectionProps {
  user: User | null;
}

export const NavigationBarSection = ({ user }: NavigationBarSectionProps): JSX.Element => {
  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName || !lastName) return 'OJ';
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };
  return (
    <nav className="w-full bg-trashed-colorswhite80">
      <div className="mx-2 md:mx-3.5 mt-2 md:mt-3.5 bg-white rounded-[100px] border-2 border-solid shadow-elevation-light-mode-100 px-3 md:px-6 py-2 md:py-3 flex items-center justify-between">
        <img
          className="w-7 h-7 md:w-9 md:h-9"
          alt="Mainstack logo"
          src="/mainstack-logo.svg"
        />

        <div className="hidden lg:flex items-center gap-5">
          {navigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className={`h-auto inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-[100px] ${
                item.isActive
                  ? "bg-[#131316] hover:bg-[#131316]"
                  : "bg-transparent hover:bg-transparent"
              }`}
            >
              <img className="w-5 h-5" alt={item.label} src={item.icon} />
              <span
                className={`font-degular-subtitle-6x-small font-[number:var(--degular-subtitle-6x-small-font-weight)] text-[length:var(--degular-subtitle-6x-small-font-size)] tracking-[var(--degular-subtitle-6x-small-letter-spacing)] leading-[var(--degular-subtitle-6x-small-line-height)] [font-style:var(--degular-subtitle-6x-small-font-style)] ${
                  item.isActive ? "text-white" : "text-[#56616b]"
                }`}
              >
                {item.label}
              </span>
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <Button
            variant="ghost"
            className="hidden md:flex h-auto w-10 p-2.5 bg-white rounded-[100px] hover:bg-white"
          >
            <img
              className="w-5 h-5"
              alt="Notifications"
              src="/notifications.svg"
            />
          </Button>

          <Button
            variant="ghost"
            className="hidden md:flex h-auto w-10 p-2.5 bg-white rounded-[100px] hover:bg-white"
          >
            <img className="w-5 h-5" alt="Chat" src="/chat.svg" />
          </Button>

          <Button
            variant="ghost"
            className="h-auto flex items-center gap-2 pl-[5px] pr-3 py-1 bg-[#eff1f6] rounded-[100px] hover:bg-[#eff1f6]"
          >
            <div className="relative w-8 h-8">
              <img
                className="absolute top-0 left-0 w-8 h-8"
                alt="Avatars"
                src="/avatars.svg"
              />
              <div className="absolute top-0 left-0 w-8 h-8 rounded-2xl bg-[linear-gradient(139deg,rgba(92,102,112,1)_0%,rgba(19,19,22,1)_100%)]" />
              <Avatar className="absolute top-0 left-0 w-8 h-8">
                <AvatarFallback className="bg-transparent font-degular-subtitle-7x-small font-[number:var(--degular-subtitle-7x-small-font-weight)] text-[length:var(--degular-subtitle-7x-small-font-size)] tracking-[var(--degular-subtitle-7x-small-letter-spacing)] leading-[var(--degular-subtitle-7x-small-line-height)] [font-style:var(--degular-subtitle-7x-small-font-style)] bg-[linear-gradient(137deg,rgba(255,255,255,1)_0%,rgba(242,243,245,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent]">
                  {getInitials(user?.first_name, user?.last_name)}
                </AvatarFallback>
              </Avatar>
            </div>
            <img className="w-6 h-6" alt="Menu" src="/menu.svg" />
          </Button>
        </div>
      </div>
    </nav>
  );
};
