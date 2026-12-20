export const asset = (path: string): string =>
  `${import.meta.env.BASE_URL}${path}`;

export interface Project {
  name: string;
  img: string;
  alt: string;
  href?: string;
}

const construction: Project = {
  name: "In the works",
  img: "img/projects/under_construction (1).jpg",
  alt: "under_construction",
};

export const projectRows: Project[][] = [
  [
    { name: "Mahjong", img: "img/projects/mahjong.jpg", alt: "Mahjong", href: "https://github.com/akasos/Mahjong-Java-App" },
    { name: "Game Hub", img: "img/projects/rawgio.png", alt: "video game photo", href: "https://akasos.github.io/game-hub/" },
    { name: "Xmas Drawing", img: "img/projects/xmas-drawing.jpg", alt: "Christmas Present", href: "https://akasos.github.io/secret-santa/" },
    { name: "Minesweeper", img: "img/projects/minesweeper.svg", alt: "Minesweeper", href: "https://akasos.github.io/minesweeper/" },
  ],
  [
    { name: "Ping Pong Queue", img: "img/projects/table-tennis.jpg", alt: "Ping Pong", href: "https://krpingpong.herokuapp.com/" },
    { name: "JS30 Drum Kit", img: "img/projects/drum.jpg", alt: "Drum", href: "https://akasos.github.io/JS30-Drum-Kit/" },
    { name: "JS30 Clock", img: "img/projects/clock.jpg", alt: "Wall Clock", href: "https://akasos.github.io/JS30-Clock/" },
    { name: "JS30 Canvas", img: "img/projects/canvas.jpg", alt: "Painting Canvas", href: "https://akasos.github.io/JS30-Canvas/" },
  ],
  [
    { name: "In the works", img: "img/projects/pair-programming.jpg", alt: "Who's my Pair", href: "https://github.com/akasos/Parrit" },
    construction,
    construction,
    construction,
  ],
];

export const hobbies = [
  { label: "Softball", img: "img/hobbies/home-plate.png", alt: "softball" },
  { label: "Running", img: "img/hobbies/shoe.png", alt: "running" },
  { label: "Reading", img: "img/hobbies/book.png", alt: "book" },
  { label: "Podcast", img: "img/hobbies/podcast.png", alt: "podcast" },
];

export const skills = [
  { title: "HTML, CSS, Javascript, React", percent: 80 },
  { title: "Spring", percent: 65 },
  { title: "Java", percent: 65 },
];
