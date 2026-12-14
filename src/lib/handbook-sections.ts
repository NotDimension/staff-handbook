/** One shared source for navigation and the handbook overview. */
export const sections = [
  { to: "/rules", label: "Rules", title: "Staff Rules", desc: "Conduct standards every staff member follows." },
  { to: "/quota", label: "Quota", title: "Quota", desc: "Weekly activity expectations and how points work." },
  { to: "/tickets", label: "Tickets", title: "Ticket Procedures", desc: "How to claim, handle, and close tickets." },
  { to: "/punishments", label: "Punishments", title: "Punishment Guidelines", desc: "Warns, mutes, kicks, bans, strikes." },
  { to: "/roles", label: "Roles", title: "Roles & Responsibilities", desc: "From Helper to Head Admin." },
  { to: "/commands", label: "Commands", title: "Commands", desc: "Every staff and management command." },
  { to: "/staff", label: "Staff", title: "Current Staff", desc: "Who's running the team right now." },
  { to: "/faq", label: "FAQ", title: "FAQ", desc: "Common staff questions answered." },
] as const;

export const navigation = [{ to: "/", label: "Home" }, ...sections] as const;
