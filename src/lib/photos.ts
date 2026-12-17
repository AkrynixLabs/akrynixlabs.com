/**
 * Photos are linked from Unsplash (free for commercial use), not stored in this repo.
 * To swap one, replace its id with the part after "photo-" in an images.unsplash.com URL.
 * Pick originals at least 3500px wide so they stay sharp on large screens.
 * These show models, not Akrynix staff, so keep captions and alt text neutral.
 */
export const photos = {
  earthAtNight: {
    id: "1451187580459-43490279c0fa",
    alt: "City lights across a continent at night, seen from orbit",
  },
  networkSwitch: {
    id: "1520869562399-e772f042f422",
    alt: "Fibre and copper cables plugged into a rack-mounted network switch",
  },
  overheadDesk: {
    id: "1550439062-609e1531270e",
    alt: "A developer at a dark desk, seen from above, working across three glowing monitors",
  },
  circuitGlow: {
    id: "1550751827-4bd374c3f58b",
    alt: "Glowing circuit traces on a dark screen, seen at an angle",
  },
  networkNodes: {
    id: "1639322537228-f710d846310a",
    alt: "Translucent cubes linked into a network on a dark background",
  },
  hardDrive: {
    id: "1597852074816-d933c7d2b988",
    alt: "The platter and read arm of an open hard drive in low light",
  },
  labBench: {
    id: "1581091226825-a6a2a5aee158",
    alt: "An engineer typing on a laptop at a workbench surrounded by cables and hardware",
  },
  conversation: {
    id: "1573497620053-ea5300f94f21",
    alt: "Two colleagues talking across a small round table by a window",
  },
  meetingRoom: {
    id: "1573164574511-73c773193279",
    alt: "A team in discussion around a long meeting table in a bright office",
  },
  hackathon: {
    id: "1504384764586-bb4cdc1707b0",
    alt: "Engineers coding on laptops in a dimly lit room at a hackathon",
  },
  wireframes: {
    id: "1573166364524-d9dbfd8bbf83",
    alt: "A person sketching screen layouts on a large whiteboard",
  },
  colleagues: {
    id: "1573496130407-57329f01f769",
    alt: "Three colleagues talking across a white table in a meeting room",
  },
  teamTable: {
    id: "1522071820081-009f0129c71c",
    alt: "A team working on laptops around a shared wooden table",
  },
  soldering: {
    id: "1563770660941-20978e870e26",
    alt: "Hands soldering components onto a circuit board",
  },
  longTable: {
    id: "1553028826-f4804a6dba3b",
    alt: "People working on laptops along a long shared table in a bright office",
  },
  whiteboard: {
    id: "1532619675605-1ede6c2ed2b0",
    alt: "Two people sketching a system on a whiteboard, one holding a laptop",
  },
  glowingLaptop: {
    id: "1580927752452-89d86da3fa0a",
    alt: "A half-open laptop glowing in the dark",
  },
  web: {
    id: "1531498860502-7c67cf02f657",
    alt: "People building software side by side on laptops at a shared desk",
  },
  architecture: {
    id: "1518770660439-4636190af475",
    alt: "Close-up of chips and traces on a circuit board",
  },
  cloud: {
    id: "1558494949-ef010cbdcc31",
    alt: "Server racks with neatly routed cables and green status lights",
  },
  operations: {
    id: "1551434678-e076c223a692",
    alt: "Two engineers working at monitors in a bright office",
  },
  consulting: {
    id: "1516321318423-f06f85e504b3",
    alt: "One person pointing at a laptop screen while another types",
  },
} as const;

export type PhotoName = keyof typeof photos;
export type CapabilityId = "web" | "architecture" | "cloud" | "operations" | "consulting";
