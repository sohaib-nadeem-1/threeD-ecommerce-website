"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="shell flex min-h-svh flex-col items-start justify-center gap-6">
      <h1 className="type-title text-5xl md:text-7xl">This page stopped working</h1>
      <p className="max-w-md text-lg text-silver">Your bag and wishlist are safe on this device. Reload the page to carry on.</p>
      <div className="flex flex-wrap gap-3">
        <Button size="lg" onClick={reset}>Reload this page</Button>
        <ButtonLink href="/" variant="outline" size="lg">Go home</ButtonLink>
      </div>
    </section>
  );
}
