export default function Hero() {
  return (
    <section className="pt-24 flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto p-6">
      <div className="flex-1 flex flex-col items-center text-center md:items-start md:text-left">
        <img src="/al-irsyad-logo.png" alt="Logo" className="w-40 mb-4" />
        <h1 className="text-2xl font-bold">Al-Irsyad Tengaran 7 Kota Batu</h1>
        <a
          href="#psb"
          className="mt-6 bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded-lg shadow-md"
        >
          Kunjungi
        </a>
      </div>
      <div className="flex-1 mt-6 md:mt-0">
        <img
          src="/gedung-asrama-al-irsyad.jpeg"
          alt="Pesantren"
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
}
