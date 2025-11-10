// @ts-check

import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	site: "https://pathosking.com",
	vite: {
		// @ts-expect-error - Tailwind CSS plugis is not typed correctly
		plugins: [tailwindcss()],
	},

	integrations: [react()],
});
