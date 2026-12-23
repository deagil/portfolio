export interface Photo {
  src: string;
  /** Pixels, for the shape of its card and to show it whole. */
  width: number;
  height: number;
  title: string;
  place?: string;
  /** Year and month. */
  date?: string;
  description: string;
  /** Which part to keep when it is cropped. */
  focus?: string;
}

export const sanFrancisco: Photo = {
  src: "/photos/san-francisco.jpg",
  width: 2048,
  height: 1536,
  title: "Techscaler Silicon Valley",
  place: "San Francisco",
  date: "2025-05",
  description: "Supported founders in San Francisco for two weeks as part of the Techscaler programme.",
};

const awayDay2024: Photo = {
  src: "/photos/away-day-2024.jpg",
  width: 800,
  height: 1200,
  title: "CodeBase Away Day ’24",
  place: "Edinburgh",
  date: "2024-09",
  description: "Annual team away day with the CodeBase cohort.",
};

const awayDay2023: Photo = {
  src: "/photos/away-day-2023.jpg",
  width: 1920,
  height: 1279,
  title: "CodeBase Away Day ’23",
  place: "Edinburgh",
  date: "2023-09",
  description: "Team away day with CodeBase — offsite with the crew.",
};

/** Newest first. San Francisco is the picture at the top of the page, so it is not repeated here. */
export const scrapbook: Photo[] = [
  {
    src: "/photos/no-code-summit.jpg",
    width: 1200,
    height: 900,
    title: "No Code Summit 2024",
    place: "Paris",
    date: "2024-10",
    description: "Attended No Code Summit in Paris — the annual gathering for no-code and automation builders.",
  },
  awayDay2024,
  awayDay2023,
  {
    src: "/photos/oxbury-100m.jpg",
    width: 800,
    height: 702,
    title: "Oxbury £100m deposits",
    place: "Chester",
    date: "2022-07",
    description:
      "Celebrating the savings milestone with the Oxbury team — deposits powering lending back into the rural economy.",
    focus: "right",
  },
  {
    src: "/photos/naqoda-wfh.jpg",
    width: 1440,
    height: 839,
    title: "Team Naqoda WFH",
    place: "Clackmannanshire",
    date: "2021-02",
    description:
      "Building core banking from home during the pandemic — Naqoda kept shipping while offices were closed.",
  },
];

export const codebasePhotos: Photo[] = [
  {
    src: "/photos/techscaler-stand.jpg",
    width: 800,
    height: 533,
    title: "Techscaler stand",
    description: "On the ground supporting founders through Techscaler’s national accelerator programmes.",
  },
  awayDay2024,
  awayDay2023,
];
