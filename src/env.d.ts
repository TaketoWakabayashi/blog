/// <reference types="astro/client" />
/// <reference path="../.astro/types.d.ts" />

declare module "virtual:offline-icons" {
	import type { IconifyIcon } from "@iconify/svelte";
	const icons: Record<string, IconifyIcon>;
	export default icons;
}
