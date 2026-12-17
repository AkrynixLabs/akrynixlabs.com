import type { CapabilityId } from "./photos";

/** The five capability areas, shared by the navigation and the home page. */
export const capabilities: {
  id: CapabilityId;
  title: string;
  icon: string;
  services: string[];
}[] = [
  {
    id: "web",
    title: "Web platforms",
    icon: "M3 5h18v12H3zM8 21h8M12 17v4",
    services: ["Dashboards & portals", "Internal tools", "AI-assisted features", "Secure APIs"],
  },
  {
    id: "architecture",
    title: "Systems architecture",
    icon: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
    services: ["System design", "Threat modelling", "AI & data architecture", "Architecture reviews"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "M7 18a4 4 0 01-.5-8 6 6 0 0111.3-1.5A4.500 4.500 0 0117.500 18Z",
    services: ["CI/CD with security checks", "Hardened cloud", "Secrets management", "Monitoring"],
  },
  {
    id: "operations",
    title: "Operational systems",
    icon: "M3 12h4l3-7 4 14 3-7h4",
    services: ["Production readiness", "Security monitoring", "Incident response", "AI output monitoring"],
  },
  {
    id: "consulting",
    title: "Technical consulting",
    icon: "M4 5h16v10H9l-5 4Z",
    services: ["Security audits", "Responsible AI readiness", "Codebase reviews", "Compliance support"],
  },
];
