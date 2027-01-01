import { cn } from "../../lib/utils";

// Page heading with a CSS-only blur-in. The text is visible from the first
// paint, so it does not delay Largest Contentful Paint or depend on JavaScript.
const BlurIn = ({ word, className }) => (
  <h1
    className={cn(
      "animate-blur-in text-center text-4xl font-bold tracking-[-0.02em] drop-shadow-sm md:text-7xl md:leading-[5rem]",
      className
    )}
  >
    {word}
  </h1>
);

export default BlurIn;
