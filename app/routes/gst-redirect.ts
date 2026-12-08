import { redirect } from "react-router";

// GST is India-only content, so it lives under /in.
export const loader = () => redirect("/in/gst", 301);
