"use client";

import Button from "@/components/Button";

export default function Home() {
  return (
    <main className="bg-background min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-primary text-4xl font-bold">Sandbox</h1>
      <Button label="Click me" onClick={() => alert("Button clicked!")} />
    </main>
  );
}