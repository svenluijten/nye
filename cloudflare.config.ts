import { defineConfig } from "cf/config";

// No entrypoint: this Worker only serves static assets, and those requests are free.
export default defineConfig({
	worker: {
		name: "nye",
		compatibilityDate: "2026-12-16",
		domains: ["nye.svenluijten.com"],
	},
});
