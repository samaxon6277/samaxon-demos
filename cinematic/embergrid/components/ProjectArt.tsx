// Card / banner artwork: real still frames from the studio film,
// extracted with FFmpeg. No procedural shapes, no stock imagery.
export default function ProjectArt({
  src,
  title,
  eager = false,
}: {
  src: string;
  title: string;
  eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="project-img"
      src={src}
      alt={`${title} — EmberGrid architecture studio`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}
