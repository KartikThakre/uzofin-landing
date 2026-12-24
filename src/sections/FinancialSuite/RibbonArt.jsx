// Decorative animated ribbon artwork built from a central shape and repeated ring elements.
export default function RibbonArt() {
  return (
    <div className="ribbon-art" aria-hidden="true">
      <div className="ribbon-core" />
      {Array.from({ length: 10 }, (_, index) => (
        <i key={index} />
      ))}
    </div>
  );
}
