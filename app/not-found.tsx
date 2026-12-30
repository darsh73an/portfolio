import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { NotFoundContent } from "@/components/profile-sections";
import { Card } from "@/components/ui";

export default function NotFound() {
  return (
    <main id="main-content" className="page-shell missing-shell" tabIndex={-1}>
      <Card className="missing-card">
        <NotFoundContent />
        <Link href="/" className="button button-primary">
          <ArrowLeft size={17} aria-hidden="true" /> Back to home
        </Link>
      </Card>
    </main>
  );
}
