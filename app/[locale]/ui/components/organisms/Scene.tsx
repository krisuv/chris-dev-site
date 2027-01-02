/** @jsxImportSource react */
import Image from 'next/image';

/** Overlay from the Penpot scene: darkens the top behind the header and fades the bottom into the page background. */
const SCENE_FADE =
  'linear-gradient(to bottom, var(--color-background) 0%, color-mix(in srgb, var(--color-background) 61%, transparent) 29%, color-mix(in srgb, var(--color-background) 18%, transparent) 49%, color-mix(in srgb, var(--color-background) 65%, transparent) 89%, var(--color-background) 100%)';

interface SceneProps {
  className?: string;
}

/**
 * Decorative horizontal-line scene (the Home tree): night artwork by default, day artwork for the light theme.
 * Darkens at the top so the header stays readable and fades into the page background at the bottom.
 * @param props.className - Extra classes, e.g. to set the height.
 * @returns The scene, hidden from assistive technology.
 */
export default function Scene({ className = '' }: SceneProps) {
  return (
    <div
      aria-hidden="true"
      data-scene
      className={`relative w-full h-[420px] tablet:h-[600px] desktop:h-[710px] overflow-hidden ${className}`}
    >
      <Image
        src="/scenes/tree.svg"
        alt=""
        width={1265}
        height={710}
        unoptimized
        style={{ colorScheme: 'dark light' }}
        className="absolute inset-0 w-full h-full object-cover object-bottom"
      />
      <div data-scene-fade className="absolute inset-0" style={{ backgroundImage: SCENE_FADE }} />
    </div>
  );
}
