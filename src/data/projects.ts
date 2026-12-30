// Newest and still-running projects come first: the browser tools you can try now, then the open-source work.
export type Project = {
  title: string;
  logo?: string;
  logoFallback?: "terminal";
  link?: string;
  linkLabel?: string;
  github?: string;
  githubExtra?: { label: string; href: string };
  paragraphs: string[];
  extraHeadline?: string;
};

export const projects: Project[] = [
  {
    title: "Pottery Stencil Maker",
    logo: "/images/pottery-stencil.svg",
    link: "/projects/pottery-stencil-maker/",
    linkLabel: "Try it in your browser",
    github: "aasimsani-labs/pottery-stencil-maker",
    paragraphs: [
      `This browser app designs underglaze stencils that fit a thrown piece. You measure the band that you want to paint on a mug, pot, vase, bowl, or plate rim. Then you layer patterns from open libraries or your own images onto the band, and you download an STL file that fits. Before you print, a print check flags plastic that is too thin, paint lines that would close up, and spans that would sag. Claude can look at the stencil and change it through a Model Context Protocol (MCP) server while you watch.`,
    ],
  },
  {
    title: "Pottery Rib Maker",
    logo: "/images/pottery-rib.svg",
    link: "/projects/pottery-rib-maker/",
    linkLabel: "Try it in your browser",
    github: "aasimsani-labs/pottery-rib-maker",
    paragraphs: [
      `This browser app designs profile ribs to 3D print for the wheel. You draw the mug, pot, or bowl that you want to throw by dragging points, and the rib’s working edge becomes that pot’s wall. A height scale and a rim line run up the rib. The rib grows by your clay’s shrinkage, so the pot leaves the kiln at the size you drew. A 3D view shows the rib against the pot on the wheel, and a print plate view shows the STL file on the bed. Claude can look at the rib and change it through a Model Context Protocol (MCP) server while you watch.`,
    ],
  },
  {
    title: "Pottery Roller Maker",
    logo: "/images/pottery-roller.svg",
    link: "/projects/pottery-roller-maker/",
    linkLabel: "Try it in your browser",
    github: "aasimsani-labs/pottery-roller-maker",
    paragraphs: [
      `This browser app designs texture and underglaze rollers to 3D print. You describe the pot, and the app sizes the roller so that a whole number of turns goes round it. The pattern then meets itself where you finish. Patterns come from the same libraries and layers as the stencil maker. A print check flags raised lines that are too thin to print and gaps that clay or underglaze would fill. Claude can look at the roller and change it through a Model Context Protocol (MCP) server while you watch.`,
    ],
  },
  {
    title: "gwt: Git Worktree Manager",
    logoFallback: "terminal",
    link: "https://github.com/aasimsani-labs/gwt-zsh",
    linkLabel: "See on GitHub",
    github: "aasimsani-labs/gwt-zsh",
    githubExtra: {
      label: "PowerShell port",
      href: "https://github.com/aasimsani-labs/gwt-powershell",
    },
    paragraphs: [
      `Stupidly simple git worktree management for ZSH (and PowerShell). Smart branch naming, interactive pruning, and automatic config copying so you can hop between parallel workstreams without losing your shell setup. Built because I kept losing track of half-finished branches and re-cloning repos to escape merge-conflict purgatory.`,
    ],
  },
  {
    title: "MeowLearning",
    logo: "/images/meowlearning.webp",
    link: "https://github.com/aasimsani-labs/meow-learning",
    linkLabel: "See on GitHub",
    github: "aasimsani-labs/meow-learning",
    paragraphs: [
      `This is a pick-your-problem style guide I created to educate everyone, from my leadership team to my ML engineers on working with AI in production settings. This is the stuff you won’t learn in most ML/AI courses.`,
    ],
  },
  {
    title: "Artificial Manga Panel Dataset",
    logo: "/images/ampd.webp",
    link: "https://github.com/aasimsani-labs/artificial_manga_panel_dataset",
    linkLabel: "See on GitHub",
    github: "aasimsani-labs/artificial_manga_panel_dataset",
    paragraphs: [
      `I love manga, but I can’t read Japanese, and Google Translate’s OCR + translation pipeline isn’t great with manga text. So I set out to build a speech-bubble detector to localize manga into English faster (which would also help official translators). There was no free, publicly available dataset to train it on, so I generated one.`,
    ],
  },
  {
    title: "ML Project Template",
    logo: "/images/copycat.webp",
    link: "https://github.com/aasimsani-labs/ml_project_template",
    linkLabel: "See on GitHub",
    github: "aasimsani-labs/ml_project_template",
    paragraphs: [
      `An open-source template repository to kickstart new Machine Learning projects in a standardized way. Originally built for CopyCat’s ML team (saving ~2 hours per project), it works for any ML team that wants a repeatable starting point.`,
    ],
  },
  {
    title: "Second Brain Slipbox",
    logo: "/images/secondbrain.webp",
    link: "https://www.linkedin.com/posts/aasimsani_secondbrain-slipbox-knowledge-activity-6962170106504167424-_HKW/",
    linkLabel: "Sneak a peek of my second brain",
    paragraphs: [
      `I read a lot and listen to a lot of podcasts, and most of it leaks out within a week. So I built a <a href="https://www.buildingasecondbrain.com/">Second Brain</a> using the <a href="https://zettelkasten.de/posts/overview/">Slipbox Method (Zettelkasten)</a>: a system that organizes what I want to keep into an interconnected web.`,
    ],
  },
  {
    title: "Agile Connects",
    logo: "/images/agileconnects.webp",
    link: "https://www.agileconnects.com/",
    extraHeadline: "Energy savings algorithm development",
    paragraphs: [
      `An algorithm to find the upper bound on energy and cost savings when Agile Connects’ IoT scheduling decides when AC units cycle on and off.`,
    ],
  },
];
