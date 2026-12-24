"use client";
import { useEffect } from "react";
import { mount } from "@/lib/ui";

/** The page is plain HTML from the server; this adds the behaviour. */
export default function Mount() {
  useEffect(() => mount(), []);
  return null;
}
