import Link from "next/link";

import Layout from "@/components/layout";
import PageHero from "@/components/PageHero";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Layout>
      <PageHero
        title="Page not found"
        desc="The page you’re looking for doesn’t exist, or the link may have changed."
      >
        <Link href="/" className="rounded-md">
          <Button variant="accent">Back home</Button>
        </Link>
        <Link href="/contact" className="rounded-md">
          <Button variant="outline-light">Contact us</Button>
        </Link>
      </PageHero>
    </Layout>
  );
}
