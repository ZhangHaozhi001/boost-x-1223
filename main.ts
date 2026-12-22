// Boost X entry program: publish the post list to the output directory.
// The four quote posts are named in POSTS.json at the repository root.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
const posts: unknown = parsed.posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error("POSTS.json must name between one and four posts");
}
for (const post of posts) {
  if (typeof post !== "string" || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`invalid post address: ${String(post)}`);
  }
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
const unique = new Set(posts as string[]);
if (unique.size !== posts.length) {
  throw new Error("POSTS.json must not repeat a post address");
}
console.log(`wrote ${posts.length} post addresses to ${join(outputDir, "POSTS.json")}`);
