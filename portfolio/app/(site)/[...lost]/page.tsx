import { notFound } from "next/navigation";
/** Sends unknown addresses to the site's own 404 page. */
export default function Lost() { notFound(); }
