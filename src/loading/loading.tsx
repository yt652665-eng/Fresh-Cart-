"use client";
import { MorphingSquare } from "@/src/app/_components/morphing-square";

export default function Loading() {
  return <div className="h-screen bg-gray-50 w-full flex justify-center items-center">
    <MorphingSquare message='Loading...' />
  </div>;
}
