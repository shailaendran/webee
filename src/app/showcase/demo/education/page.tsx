import Link from "next/link";
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918825601897";
const wa = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const courses = [
  { title: "Web Development Fundamentals", duration: "12 weeks", level: "Beginner", color: "bg-[#FF8FB1]" },
  { title: "UI/UX Design Masterclass", duration: "8 weeks", level: "Intermediate", color: "bg-[#8EC9FF]" },
  { title: "Digital Marketing Strategy", duration: "6 weeks", level: "Beginner", color: "bg-[#9BE28F]" },
  { title: "Data Analytics with Python", duration: "10 weeks", level: "Advanced", color: "bg-[#C7A6FF]" },
];

export default function EducationDemo() {
  return (
    <div className="min-h-svh bg-[#FFF4C7] text-[#1B1B3A] font-sans p-4 lg:p-8">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border-[3px] border-[#1B1B3A] bg-white px-6 py-3">
        <Link href="/showcase" className="text-xl font-black">✏️ Bright Minds</Link>
        <a href={wa("Hi Bright Minds, I have a question about admissions.")} className="rounded-full bg-[#1B1B3A] px-5 py-2 text-sm font-bold text-white">Admissions</a>
      </nav>
      <header className="mx-auto max-w-3xl py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-black leading-tight">Learn something you can <span className="inline-block -rotate-2 rounded-2xl bg-[#FF8FB1] px-3">show off</span></h1>
        <p className="mt-6 text-lg">Short, practical courses. Pick one and start.</p>
      </header>
      <main className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {courses.map((c) => (
          <article key={c.title} className={`rounded-[2rem] border-[3px] border-[#1B1B3A] p-7 shadow-[8px_8px_0_#1B1B3A] ${c.color}`}>
            <div className="flex gap-2 text-xs font-black uppercase">
              <span className="rounded-full bg-white px-3 py-1">{c.level}</span>
              <span className="rounded-full bg-white px-3 py-1">{c.duration}</span>
            </div>
            <h2 className="my-6 text-3xl font-black leading-tight">{c.title}</h2>
            <a href={wa(`Hi Bright Minds, I want to join ${c.title}.`)} className="inline-block rounded-full border-[3px] border-[#1B1B3A] bg-white px-6 py-2 font-black">Enrol me</a>
          </article>
        ))}
      </main>
      <footer className="px-6 py-8 text-center text-sm ">
        WEBEE demo concept, not a completed client project.{" "}
        <a href={wa("Hi WEBEE, I want a website like the education demo.")} className="underline">Want a website like this?</a>
      </footer>
    </div>
  );
}
