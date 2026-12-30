import { Dashboard } from "@/components/dashboard";
import { Projects } from "@/components/projects";
import { Contact, Skills } from "@/components/profile-sections";

export default function Home() {
  return (
    <div className="page-shell home-shell">
      <main id="main-content" tabIndex={-1}>
        <Dashboard />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </div>
  );
}
