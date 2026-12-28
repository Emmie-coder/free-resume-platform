import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Star, Wand2, Layout, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function ResumePlatform() {
  const plannedFeatures = [
    {
      icon: FileText,
      title: "Guided Resume Builder",
      desc: "A planned step-by-step editor for organizing experience, education, skills, and projects."
    },
    {
      icon: Wand2,
      title: "AI-Assisted Improvements",
      desc: "Planned, optional suggestions for clearer writing and better alignment with a job description."
    },
    {
      icon: Star,
      title: "Transparent Resume Feedback",
      desc: "A planned review of clarity, structure, and relevant evidence—not a prediction of hiring outcomes."
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Open-source project · Early development
          </p>
          <h1 className="mb-6 text-4xl font-bold text-slate-900 md:text-5xl">
            A more accessible way to prepare your <span className="text-indigo-600">next resume</span>
          </h1>
          <p className="mx-auto mb-8 max-w-3xl text-lg text-slate-600">
            Free Resume Platform is being built to make practical resume guidance and career-document tools more accessible. Our goal is to keep useful core features free and develop the project transparently with the community.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" disabled>Resume builder — coming soon</Button>
            <Button size="lg" variant="outline" disabled>Document analysis — planned</Button>
          </div>
          <p className="mt-3 text-sm text-slate-500">
            This prototype introduces the project. The interactive resume workflows are not available yet.
          </p>
        </motion.header>

        <section aria-labelledby="planned-features" className="mb-16">
          <h2 id="planned-features" className="mb-6 text-center text-2xl font-bold text-slate-900">
            What we plan to build
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {plannedFeatures.map((feature) => (
              <Card key={feature.title} className="rounded-2xl shadow-sm">
                <CardContent className="p-6">
                  <feature.icon className="mb-4 h-10 w-10 text-indigo-600" aria-hidden="true" />
                  <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-slate-600">{feature.desc}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Planned feature
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-16 grid gap-6 md:grid-cols-2">
          <Card className="rounded-2xl">
            <CardContent className="p-8">
              <Layout className="mb-4 h-10 w-10 text-indigo-600" aria-hidden="true" />
              <h2 className="mb-3 text-2xl font-semibold">Clear, practical documents</h2>
              <p className="mb-4 text-slate-600">
                We plan to provide readable resume layouts that prioritize clear structure, accessible design, and compatibility with common recruitment workflows.
              </p>
              <ul className="list-inside list-disc space-y-1 text-slate-600">
                <li>Simple, professional templates</li>
                <li>Readable section hierarchy</li>
                <li>Document export planned</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardContent className="p-8">
              <ShieldCheck className="mb-4 h-10 w-10 text-indigo-600" aria-hidden="true" />
              <h2 className="mb-3 text-2xl font-semibold">Privacy and user control</h2>
              <p className="mb-4 text-slate-600">
                Resume documents can contain sensitive personal information. Privacy and security requirements will be designed before the platform accepts or stores real documents.
              </p>
              <ul className="list-inside list-disc space-y-1 text-slate-600">
                <li>Data minimization as a design goal</li>
                <li>Clear consent and retention practices</li>
                <li>Deletion controls required before cloud storage</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-slate-900">Built in the open, for broader access</h2>
          <p className="mx-auto mb-6 max-w-2xl text-slate-600">
            We are at the beginning of the journey. Follow the repository to review progress, report issues, and contribute ideas.
          </p>
          <a
            href="https://github.com/Emmie-coder/free-resume-platform"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            View the open-source project
          </a>
        </motion.footer>
      </div>
    </main>
  );
}
