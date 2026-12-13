# Muhammad Choudhry's portfolio

I'm a computer science graduate in Belfast. I use this site to share my work experience, the projects I've built, and the tools I work with. It's styled like a pixel-art RPG, with a different landscape for each section and a cat that follows you as you scroll.

[Explore the live portfolio](https://protofolio-fjlj.vercel.app/)

![The portfolio home page, with a character card, pixel cat, and Press Start button](docs/screenshots/home.png)

## What you can explore

- **Character Status** introduces me and covers my education and development interests.
- **Quest Log** lists my past and current roles. Pick a role to see what I worked on there.
- **Achievements** is a project carousel. Use the arrows to browse apps like my personal finance tracker and colour palette generator.
- **Inventory** groups my skills into languages, frameworks, tools, and professional skills. Pick a bag to see what's inside.
- **Join the Party** has my contact details and links to GitHub and LinkedIn.

## Run it locally

Use Node.js 20.9 or newer and npm. Clone the repository, install the dependencies, and start the development server.

```bash
git clone https://github.com/MuhammadChoudhry1/protofolio.git
cd protofolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run a production build locally, stop the development server and use the same address after running these commands.

```bash
npm run build
npm start
```

The site uses Next.js, React, TypeScript, and Tailwind CSS. The page content lives in [`components/`](components/), and the scenery and character animations live in [`components/rpg/`](components/rpg/).

## Screenshots

### Quest Log

![The forest-themed Quest Log with a list of roles on the left and details for the selected role on the right](docs/screenshots/quest-log.png)

### Achievements

![The desert-themed project carousel showing a project, its description, and the next and previous controls](docs/screenshots/achievements.png)

### Inventory

![The snowy Inventory screen with the Spellbook tab open and programming languages displayed in item slots](docs/screenshots/inventory.png)
