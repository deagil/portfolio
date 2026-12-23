import { codebasePhotos, type Photo } from "@/lib/photos";

export interface Logo {
  src: string;
  label: string;
  /** How to keep a one-colour logo visible: `light` ones vanish on a light page, `dark` ones on a dark page. */
  tone?: "light" | "dark" | "navy";
}

export interface Job {
  slug: string;
  company: string;
  title: string;
  /** Year and month. */
  start: string;
  /** Left out for the current role. */
  end?: string;
  url: string;
  icon: string;
  /** For search results and link previews. */
  description: string;
  logos: Logo[];
  photos?: Photo[];
  press: { url: string; title: string }[];
}

const php: Logo = { src: "/logos/php.svg", label: "PHP" };
const mysql: Logo = { src: "/logos/mysql.svg", label: "MySQL" };
const clearbank: Logo = { src: "/logos/clearbank.jpeg", label: "ClearBank" };
const jenkins: Logo = { src: "/logos/jenkins.svg", label: "Jenkins" };

const seriesC = {
  url: "https://www.finextra.com/newsarticle/39967/oxbury-closes-series-c-acquires-software-provider-naqoda",
  title: "Oxbury closes Series C, acquires software provider Naqoda",
};

/** Newest first. The long text for each is in `content/work/`. */
export const jobs: Job[] = [
  {
    slug: "codebase",
    company: "CodeBase",
    title: "Data Manager & Product Engineer",
    start: "2022-10",
    url: "https://thisiscodebase.com/",
    icon: "/logos/codebase.png",
    description:
      "Sole engineer launching Techscaler, Scotland’s £42M national accelerator, from zero to production in under six weeks. Co-led CodeBase’s first Product team.",
    logos: [
      { src: "/logos/zapier.svg", label: "Zapier" },
      { src: "/logos/retool.svg", label: "Retool", tone: "dark" },
      { src: "/logos/hubspot.svg", label: "HubSpot" },
      { src: "/logos/aws.svg", label: "AWS", tone: "navy" },
      { src: "/logos/supabase.svg", label: "Supabase" },
      { src: "/logos/postgresql.svg", label: "PostgreSQL" },
      { src: "/logos/nextjs.svg", label: "Next.js" },
      { src: "/logos/typescript.svg", label: "TypeScript" },
      { src: "/logos/cursor.svg", label: "Cursor", tone: "light" },
      { src: "/logos/claude.svg", label: "Claude" },
    ],
    photos: codebasePhotos,
    press: [
      {
        url: "https://www.gov.scot/news/growing-scotlands-entrepreneurial-economy-2/",
        title: "Growing Scotland’s entrepreneurial economy",
      },
      {
        url: "https://futurescot.com/scottish-governments-flagship-tech-programme-helps-founders-raise-52-million-in-first-year/",
        title: "Flagship tech programme helps founders raise £52 million in first year",
      },
    ],
  },
  {
    slug: "oxbury-bank",
    company: "Oxbury Bank",
    title: "Software Engineer",
    start: "2022-01",
    end: "2022-10",
    url: "https://www.oxbury.com",
    icon: "/logos/oxbury.png",
    description:
      "After Oxbury acquired Naqoda: documentation and video training for developers, code review, feature delivery, and support for production banking systems.",
    logos: [php, mysql, clearbank, jenkins],
    press: [
      seriesC,
      {
        url: "https://www.chesterstandard.co.uk/news/25765767.chester-tech-firm-oxbury-bank-named-fastest-growing-times/",
        title: "Chester tech firm Oxbury Bank named fastest growing by Times",
      },
      {
        url: "https://financialit.net/news/banking/british-business-bank-increases-existing-sustainability-incentivising-enable-guarantee",
        title: "British Business Bank increases ENABLE guarantee with Oxbury Bank to £300M",
      },
    ],
  },
  {
    slug: "naqoda",
    company: "Naqoda",
    title: "Software Developer",
    start: "2020-02",
    end: "2022-01",
    url: "https://www.naqoda.systems/",
    icon: "/logos/naqoda.png",
    description:
      "Core banking: transactions, payments, and direct debit collection, with integrations to ClearBank, Experian CAIS, and ComplyAdvantage.",
    logos: [php, mysql, clearbank, { src: "/logos/experian.png", label: "Experian" }, jenkins],
    press: [seriesC],
  },
];

export function findJob(slug: string): Job | undefined {
  return jobs.find((job) => job.slug === slug);
}
