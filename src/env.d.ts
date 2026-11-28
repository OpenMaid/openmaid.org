// What the build reads of OME (astro.config.mjs).
declare module 'virtual:ome' {
	const ome: {
		// The project's name (site.config.mjs), which ends every page's title.
		title: string;
		version: string;
		commit: string;
		repository: string;
		references: Record<string, string>;
		games: {
			id: string;
			title: string;
			titles: string[];
			engineBuild: string;
			scriptRevisions: string[];
			play: string | null;
			modding: string | null;
			site: string | null;
			cover: { url: string; sha256: string } | null;
			baseMod: { id: string; version: string };
			scriptIndex: boolean;
		}[];
		databases: {
			game: string;
			revision: string;
			dir: string;
			thumbnails: Record<string, string[]>;
			cards?: Record<string, number>;
			linkIcons?: string[];
			darkPictures?: Record<string, string[]>;
			// The loaded tables an entity's page draws as a grid, by kind and table: the grid's width.
			grids?: Record<string, Record<string, number>>;
			// The checked copy of its cover (src/lib/covers.mjs), or null.
			cover: { source: string; name: string; type: string; width: number; height: number } | null;
		}[];
		// The reference bundle's zip (src/lib/bundle.mjs), which src/lib/reference.mjs reads.
		bundle: string;
	};
	export default ome;
}

declare namespace App {
	interface Locals {
		// An entity page's name in each language it has one, by tag (src/components/PageTitle.astro).
		omeNames?: Record<string, string>;
	}
}
