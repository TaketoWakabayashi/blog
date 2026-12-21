/**
 * Svelte 部品（@iconify/svelte）で使うアイコンを、ビルド時に @iconify-json/* から取り出して同梱する Vite プラグイン。
 *
 * @iconify/svelte はアイコン名（"material-symbols:search" など）を渡すと、表示時に api.iconify.design から
 * アイコンデータを取得する。ここで生成したデータ（body / width / height）を渡せば API には問い合わせない。
 *
 * 使い方: import offlineIcons from "virtual:offline-icons";
 *         <Icon icon={offlineIcons["material-symbols:search"]} />
 *
 * 新しいアイコンを使うときは astro.config.mjs の offlineIcons([...]) に名前を追加する。
 * 指定した名前が見つからない場合はビルドを失敗させる。
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const VIRTUAL_ID = "virtual:offline-icons";
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

const require = createRequire(import.meta.url);

function loadIconSet(prefix) {
	const path = require.resolve(`@iconify-json/${prefix}/icons.json`);
	return JSON.parse(readFileSync(path, "utf-8"));
}

function resolveIcon(set, name) {
	// エイリアスは親アイコンのデータに上書き分を重ねて解決する
	const alias = set.aliases?.[name];
	if (alias) {
		const parent = resolveIcon(set, alias.parent);
		if (!parent) return undefined;
		const { parent: _parent, ...overrides } = alias;
		return { ...parent, ...overrides };
	}
	return set.icons[name];
}

export function offlineIcons(names) {
	return {
		name: "offline-icons",
		resolveId(id) {
			if (id === VIRTUAL_ID) return RESOLVED_ID;
		},
		load(id) {
			if (id !== RESOLVED_ID) return;

			const sets = new Map();
			const icons = {};
			for (const fullName of names) {
				const [prefix, name] = fullName.split(":");
				if (!sets.has(prefix)) sets.set(prefix, loadIconSet(prefix));
				const set = sets.get(prefix);
				const icon = resolveIcon(set, name);
				if (!icon) {
					throw new Error(`[offline-icons] アイコンが見つかりません: ${fullName}`);
				}
				icons[fullName] = {
					body: icon.body,
					width: icon.width ?? set.width ?? 16,
					height: icon.height ?? set.height ?? 16,
					...(icon.left !== undefined && { left: icon.left }),
					...(icon.top !== undefined && { top: icon.top }),
				};
			}
			return `export default ${JSON.stringify(icons)};`;
		},
	};
}
