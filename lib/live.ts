// Scheduled publishing: a post appears once its `date` arrives (UK time).
// The list is re-checked hourly, so nothing needs redeploying on the day.
import { cacheLife } from "next/cache";
import { posts } from "./posts";

export async function livePosts() {
  "use cache";
  cacheLife("hours");
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
  return posts.filter((p) => p.date <= today);
}
