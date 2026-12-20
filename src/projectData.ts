export interface ProjectItem {
  pic: string;
  title: string;
  slug: string;
  product: string;
  description: string;
  tech: string[];
  weblink: string;
  githublink: string;
}

export const projectData: ProjectItem[] = [
  {
    pic: "/projects/portfolio.png",
    title: "Portfolio",
    slug: "porto",
    product: "Personal portfolio",
    description:
      "My personal website developed to highlight my skills, projects, and experience. The page is still under development and contains a few hidden features, the color scheme can for example be changed by pressing space!",
    tech: ["React", "Vite", "Tailwind", "TypeScript"],
    weblink: "https://emmafredriksen.vercel.app/",
    githublink: "https://github.com/efredriksen05/porto",
  },
  {
    pic: "/projects/opplist.png",
    title: "Opplist",
    slug: "opp",
    product: "Shared point list",
    description:
      'Opplist is a casual hobby project made for my friend group where we give each other points every time someone is being an "opp"',
    tech: ["React", "Supabase", "Tailwind"],
    weblink: "https://opplist.vercel.app/",
    githublink: "https://github.com/efredriksen05/opplist",
  },

  {
    pic: "/projects/rickandmorty.png",
    title: "Rick and Morty Page",
    slug: "r&m",
    product: "Character explorer",
    description:
      "Explore a selection of characters from the TV universe Rick and Morty. Search by name or use the filters to narrow down the results, and mark your favorites with a star.",
    tech: ["React", "Vite", "CSS", "TypeScript"],
    weblink: "https://rickandmorty-rust-seven.vercel.app/",
    githublink: "https://github.com/efredriksen05/IT2810-Project-1",
  },

  {
    pic: "/projects/artex.png",
    title: "Artex",
    slug: "artex",
    product: "Artwork explorer",
    description:
      "Explore artworks from the Metropolitan Museum of Art collection. Users can search, filter and sort the artwork catalogue, browse results using pagination and open individual artworks to view additional information. Users can also create an account, log in, create personal galleries and add artworks to their galleries.",
    tech: ["React", "Vite", "Tailwind", "TypeScript", "GraphQL", "MongoDB"],
    weblink: "",
    githublink: "https://github.com/efredriksen05/IT2810-Project-2",
  },

  {
    pic: "/projects/digdog.png",
    title: "DigDog",
    slug: "dog",
    product: "Platform for digital dogshows",
    description:
      "Platform for digital dogshows, where users can participate in dogshows without being present. Competitors can share pictures, enter competitions, create their own profile and like and comment on other users posts. Built as a project for the course TDT4140 Program development at NTNU",
    tech: ["React", "TypeScript", "Tailwind", "PocketBase"],
    weblink: "",
    githublink: "https://github.com/efredriksen05/Digdog",
  },
  {
    pic: "/projects/realfagskjelleren.png",
    title: "Realfagskjelleren",
    slug: "real",
    product: "Website for studentbar",
    description:
      "Website for the studentbar Realfagskjelleren. The page is still under development and is a part of Appkom's projects",
    tech: ["React", "Tailwind"],
    weblink: "https://realfagkjelleren.vercel.app/",
    githublink: "https://github.com/appKom/Realfagkjelleren-frontend",
  },
  {
    pic: "/projects/musicrating.png",
    title: "MusicRating",
    slug: "music",
    product: "Application for rating music",
    description:
      "Application that allows users to rate songs and share their opinions with other users. Built as a project for the course IT1901 at NTNU",
    tech: ["Java", "Springboot", "JavaFX"],
    weblink: "",
    githublink: "https://github.com/efredriksen05/Music-Rating",
  },
  {
    pic: "/projects/doodle.png",
    title: "Doodle",
    slug: "draw",
    product: "Digital drawing tool",
    description:
      "Doodle is an application where users can draw pixel paintings and save them as JSON files. Developed as a project in TDT4100 Object Oriented Programming at NTNU",
    tech: ["Java", "JavaFX"],
    weblink: "",
    githublink: "https://github.com/efredriksen05/Doodle",
  },
];
