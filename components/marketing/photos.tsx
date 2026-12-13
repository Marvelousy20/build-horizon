import Image from "next/image";
import courtyard from "@/public/images/about-courtyard.jpg";
import frame from "@/public/images/frame-detail.jpg";
import hero from "@/public/images/hero-structure.jpg";
import { imageDisclosure } from "@/lib/content/site";

export function HeroPhoto() {
  return (
    <Image
      src={hero}
      alt="Unfinished concrete residential frame, with open floor slabs, columns and exposed reinforcement."
      fill
      priority
      sizes="(min-width: 1024px) 58vw, 100vw"
      placeholder="blur"
      className="object-cover"
    />
  );
}

export function CourtyardPhoto() {
  return (
    <figure>
      <Image
        src={courtyard}
        alt="Unfinished residential courtyard with brick walls, concrete beams and stacked timber formwork."
        sizes="(min-width: 1024px) 50vw, 100vw"
        placeholder="blur"
        className="h-auto w-full"
      />
      <figcaption className="mt-2 text-[13px] leading-5 text-steel">{imageDisclosure}</figcaption>
    </figure>
  );
}

export function FramePhoto() {
  return (
    <figure>
      <Image
        src={frame}
        alt="Close view of a concrete column-and-slab frame under construction, with reinforcement bars still exposed."
        sizes="(min-width: 1024px) 42vw, 100vw"
        placeholder="blur"
        className="h-auto w-full"
      />
      <figcaption className="mt-2 text-[13px] leading-5 text-steel">{imageDisclosure}</figcaption>
    </figure>
  );
}

