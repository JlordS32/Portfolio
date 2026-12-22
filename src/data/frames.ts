const files = import.meta.glob<string>("../assets/frames/**/*.webp", {
   eager: true,
   query: "?url",
   import: "default",
});

const framesOf = (name: string) =>
   Object.keys(files)
      .filter((path) => path.includes(`/frames/${name}/`))
      .sort()
      .map((path) => files[path]);

export const FRAMES = {
   hero: framesOf("hero"),
   heroSmall: framesOf("hero-small"),
   laptop: framesOf("laptop"),
   prompt: framesOf("prompt"),
   core: framesOf("core"),
};
