# Jordan Mitchel | Product analytics and AI evaluation

<img src="src/assets/chibi/wave.webp" alt="Chibi of Jordan waving" width="170" align="right">

Hi! You can call me Jojo or Michelle. I check whether AI features and product changes really work, and this is the code for my portfolio website.

**[Visit the website](https://mitchelljojo.github.io/portfolio-website/)** · [LinkedIn](https://www.linkedin.com/in/jojo-mitchel)

## What's on the website

Three case studies from my work in customer care:

1. **Measuring the quality of AI chat summaries.** It includes a small interactive example: choose Wrong, Missing or Correct to see where an AI summary and the original chat agree or differ. The chat is made up.
2. **Finding out why a chat assistant was used less than expected.**
3. **Building an agent that asks questions before analysis starts.** I'm still testing this one.

You'll also find my experience, skills and contact details. The notebooks for my practice projects are in my [Portofolio repository](https://github.com/mitchelljojo/Portofolio).

## Built with

- React, TypeScript and Vite
- Plain CSS and SVG for the ribbon chart and animations, which turn off for visitors who prefer reduced motion
- GitHub Actions and GitHub Pages, which publish every change to `main`

I built it with help from Codex and Claude Code.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/mitchelljojo/portfolio-website.git
cd portfolio-website
npm install
npm run dev
```

Then open http://localhost:3000/portfolio-website/.

Most of the website's text is in `src/data.ts`. Before publishing a change, run `npm run lint` to check the types and `npm run build` to check that it builds.
