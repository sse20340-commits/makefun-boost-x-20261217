// Boost X entry for make.fun (boost-x-daily-20261217-2000).
// The four quote posts and their play codes live in POSTS.json;
// see README.md for the human-readable summary.
import posts from "./POSTS.json" with { type: "json" };

console.log(posts.competition, posts.posts.length, "quote posts");
