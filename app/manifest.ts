import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Otherkind Technologies",
    short_name: "Otherkind",
    description:
      "We help businesses turn ambitious ideas into thoughtful brands, products and solutions through a blend of strategy, creativity and technology.",
    start_url: "/",
    display: "standalone",
    background_color: "#FDFDFC",
    theme_color: "#091A14",
    icons: [
      {
        src: "/assets/otherkind/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
