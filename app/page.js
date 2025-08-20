import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Section from "./components/section";
import Footer from "./components/footer";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />

      <Section id="psb" title="PSB Online" titleClassName="text-center">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 flex justify-center">
            <Image
              src="/gedung-asrama-al-irsyad.jpeg"
              alt="Gedung Asrama Al Irsyad"
              width={350}
              height={220}
              className="rounded-lg shadow-md object-cover"
            />
          </div>
          <div className="flex-1">
            <p>
              Pesantren Islam Al-Irsyad Tengaran 7 Kota Batu adalah salah satu wadah
              pendidikan Islam yang menggabungkan ilmu-ilmu keislaman dengan ilmu
              umum dalam rangka mencetak generasi Islam...
            </p>
            <a
              href="https://psb.pesantrenalirsyad7.org/"
              target="_blank"
              className="inline-block mt-4 bg-green-700 text-white px-6 py-2 rounded-lg"
              rel="noopener noreferrer"
            >
              psb.pesantrenalirsyad7.org
            </a>
          </div>
        </div>
      </Section>

      <Section id="about" title="Visi">
        <p>Lorem Ipsum ...</p>
      </Section>

      <Section id="misi" title="Misi">
        <p>Lorem Ipsum ...</p>
      </Section>

      <Section id="tujuan" title="Tujuan">
        <p>Lorem Ipsum ...</p>
      </Section>

      <Footer />
    </div>
  );
}
