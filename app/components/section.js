export default function Section({ id, title, children, titleClassName }) {
  return (
    <section id={id} className="max-w-6xl mx-auto p-6 py-12 text-white">
      <h2 className={`text-2xl font-bold mb-4 ${titleClassName || ""}`}>
        {title}
      </h2>
      {children}
    </section>
  );
}
