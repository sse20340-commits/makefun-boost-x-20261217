// Boost X entry for make.fun (boost-x-daily-20261217-2000).
// The four quote-post URLs live in POSTS.json; see README.md
// for the human-readable summary and play codes.
import posts from "./POSTS.json" with { type: "json" };

console.log("boost-x-daily-20261217-2000", posts.posts.length, "quote posts");
