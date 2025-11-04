export interface Innovation {
  title: string;
  date: string;
  preview: string;
  badge: "NEW" | "IMPROVED" | "FEATURE";
}

export const innovationsData: Innovation[] = [
  {
    title: "Power Hours Now Live",
    date: "Jan 15, 2025",
    preview: "Get 2x faster AI generation when you need it most...",
    badge: "NEW",
  },
  {
    title: "Backend Generation 2.0",
    date: "Jan 10, 2025",
    preview: "CRUD, auth, and API routes generated 50% faster...",
    badge: "IMPROVED",
  },
  {
    title: "Marketplace Credits Launch",
    date: "Jan 5, 2025",
    preview: "Team and Pro users now get monthly component credits...",
    badge: "FEATURE",
  },
];