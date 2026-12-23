import { notFound } from "next/navigation";
import { StudioCapture } from "@/components/three/StudioCapture";

export default function StudioPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <StudioCapture />;
}
