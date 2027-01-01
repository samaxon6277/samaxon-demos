export type Project = {
  slug: string;
  title: string;
  category: "Residences" | "Workplaces" | "Interiors" | "Masterplans";
  year: string;
  image: string; // still frame from the studio film (FFmpeg extract)
  blurb: string;
  detail: string;
  stats: [string, string][];
};

export const CATEGORIES = ["All Work", "Residences", "Workplaces", "Interiors", "Masterplans"] as const;

// Demo portfolio — every project, number and result below is fictional demo
// content. The imagery is still frames from this site's studio film.
export const PROJECTS: Project[] = [
  {
    slug: "dusk-penthouse",
    title: "Dusk Penthouse",
    category: "Residences",
    year: "2026",
    image: "/stills/still-01.webp",
    blurb: "A top-floor home wrapped in glass, planned around one thing — the hour when the city turns amber.",
    detail:
      "Living spaces face the sunset wall of glass; bedrooms turn inward to a quiet stone core. Polished floors carry the evening light deep into the plan, so the whole home glows without a single decorative lamp.",
    stats: [["Built-up area", "6,400 sq ft"], ["Glass frontage", "270°"], ["Status", "Demo case"]],
  },
  {
    slug: "material-library",
    title: "The Material Library",
    category: "Interiors",
    year: "2026",
    image: "/stills/detail-shelf.webp",
    blurb: "Our own studio wall — hundreds of stone, timber and fabric samples, lit like a gallery.",
    detail:
      "Clients choose finishes standing in front of the real material, not a catalogue photo. Backlit shelves keep colours honest from morning to dusk, and every project palette is pinned beside the model it belongs to.",
    stats: [["Samples on wall", "480+"], ["Material families", "12"], ["Status", "Demo case"]],
  },
  {
    slug: "skyline-workspace",
    title: "Skyline Workspace",
    category: "Workplaces",
    year: "2025",
    image: "/stills/detail-window.webp",
    blurb: "A design office above the city — drafting tables at the glass, focus rooms behind the orange wall.",
    detail:
      "Open benches run along the windows for daylight work, while the warm solid wall hides meeting and model rooms. The plan reads in one glance: light in front, quiet behind.",
    stats: [["Floor plate", "11,000 sq ft"], ["Workstations", "64"], ["Status", "Demo case"]],
  },
  {
    slug: "model-city-quarter",
    title: "Model City Quarter",
    category: "Masterplans",
    year: "2026",
    image: "/stills/detail-model.webp",
    blurb: "A whole neighbourhood on one table — towers, streets and trees, lit window by window.",
    detail:
      "Before a single drawing is issued, the quarter is built at 1:500 and walked around with the client. Heights, shadows and street widths are argued over the model, where everyone can see the answer.",
    stats: [["Model scale", "1:500"], ["Buildings modelled", "36"], ["Status", "Demo case"]],
  },
  {
    slug: "ember-courtyard-house",
    title: "Ember Courtyard House",
    category: "Residences",
    year: "2025",
    image: "/stills/still-04.webp",
    blurb: "Rooms gathered around a warm central court, so evening light reaches every corner of the house.",
    detail:
      "The courtyard wall is finished in a deep amber plaster that holds the last sun. Corridors become galleries, the court becomes the living room, and the house stays private from the street.",
    stats: [["Plot", "9,600 sq ft"], ["Courtyard", "1,200 sq ft"], ["Status", "Demo case"]],
  },
  {
    slug: "glass-corner-studio",
    title: "Glass Corner Studio",
    category: "Workplaces",
    year: "2025",
    image: "/stills/still-02.webp",
    blurb: "A corner floor with two glass faces and one calm column — architecture that stays out of the way.",
    detail:
      "Structure is pulled to a single polished column so the floor stays completely open. Teams rearrange benches as projects change; the view and the light never move.",
    stats: [["Floor plate", "8,200 sq ft"], ["Ceiling height", "3.6 m"], ["Status", "Demo case"]],
  },
  {
    slug: "drafting-atelier",
    title: "Drafting Atelier",
    category: "Interiors",
    year: "2024",
    image: "/stills/detail-desk.webp",
    blurb: "Angled drawing boards, task lamps and the model table within arm's reach — a room built for making.",
    detail:
      "Every workstation pairs a drafting surface with a view of the shared model, so a sketch and its building are never in different rooms. Warm task light keeps paper white and eyes rested.",
    stats: [["Drawing boards", "18"], ["Task lights", "18"], ["Status", "Demo case"]],
  },
  {
    slug: "twilight-towers",
    title: "Twilight Towers",
    category: "Masterplans",
    year: "2024",
    image: "/stills/still-06.webp",
    blurb: "Twin residential towers composed against the evening skyline, tested in model before in concrete.",
    detail:
      "The pair is staggered so no home looks into another, and every living room takes a slice of the sunset. The lit model was photographed at dusk to prove the skyline before approval.",
    stats: [["Homes", "212"], ["Towers", "02"], ["Status", "Demo case"]],
  },
];
