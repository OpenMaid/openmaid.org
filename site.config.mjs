// What a build of the site reads (site design §10.1, §11).
//
// Everything of OME comes from its reference bundle, OME-reference-<version>.zip (src/lib/bundle.mjs, site plan §6.1):
// OME_BUNDLE (a zip, or a folder holding one); else OME_CHECKOUT, an OME checkout whose tools/reference_bundle.py the
// build runs into bundle/checkout/ (Python from OME_PYTHON); else a zip in bundle/; else the checkout below.
export default {
	// The project's name, which every page's title ends with, and the site's address (the user, 2026-11-22; site plan
	// §11): the project is Open Maid, and Open Maid Engine (OME) is its engine.
	title: 'Open Maid',
	site: 'https://openmaid.org',
	ome: {
		// The OME checkout a bundle is built from when no other source is given, relative to this file.
		checkout: '../age-reimpl',
		// OME's repository. A guide's link to an OME file outside the guides goes to that file here, at the bundle's
		// commit; the home page links its releases.
		repository: 'https://github.com/OpenMaid/OpenMaidEngine',
		// The OME a deploy builds with (site plan §15): 'latest', the newest release when the deploy runs, with no change
		// here; a release's tag, to hold one; or 'develop', the branch's head, which has no release's bundle, so the
		// deploy makes one. The deploy exports each game with that OME's exporter and reads that OME's reference
		// bundle, so the two always agree. A local build does not read it (the order above).
		release: 'latest',
	},
	// The games whose database the build makes (site design §8, §10.1), each from one export: the folder OME's
	// `data-export` writes, in data/<game>/, whose manifest.json names the game's revision. The OME_SITE_GAMES
	// environment variable overrides which are built, as a comma-separated list; empty builds the site without a
	// database. A deploy makes the exports itself from the installs in its bucket (site plan §15).
	games: {
		kamidori: {
			// The game's version, as its installer gives it, which the game's pages show. The exporter reads it from the
			// Windows registry of the machine the game was installed on, which a deploy's runner is not, so the deploy gives
			// it (`data-export --game-version`). Change it when the install in the bucket changes.
			gameVersion: '2.00.0019',
			// The translations an export carries beside the game's own text (site design §8.6). The deploy imports each from
			// the translated install in its bucket (translations/<game>/<language>/) with OME's `omp text import-scripts`
			// and the options given, into a language package of the id, name and authors given, which the site credits.
			translations: [
				{
					language: 'en',
					import: ['--from-overlay-root', 'patch', '--from-allow-bmp-as-agf'],
					package: { id: 'local.kamidori-en', name: 'English (Kamidori_Translated, imported)', authors: ['Aroduc'] },
				},
			],
			// The picture a kind's lists and tooltips show, by the export's picture names, first found first. An explicit
			// picture is never shown there (site design §8.11). A kind not named shows its first picture, and one given no
			// names shows none.
			// A kind titled by a reference (a recipe, by the item it makes) shows its target's when it has none.
			thumbnails: {
				item: ['icon'],
				skill: ['icon'],
				unit: ['battle_face', 'face', 'sprite'],
				quest: ['journal_icon'],
				condition: ['icon'],
				world_area: ['picture'],
				element: ['icon'],
				map_object: ['sprite'],
			},
			// The kinds whose thumbnail a link to one of their entries shows before its name, in an infobox, a list's
			// cells and a related table's details, as the game draws an element's icon beside its name.
			linkIcons: ['element'],
			// The entry whose picture a kind's card on the game's front page shows, by id (site plan §10.3, finding 18),
			// where the first entry with a picture says less of the kind; a kind with no picture shows its initial.
			cards: { item: 250, condition: 9 },
			// The columns a kind's list shows before a visitor chooses others, and a "Related" table of its entries beside
			// each name (site plan §9.1), by the list's keys: a field's name, and an array's element by the field's name and
			// OME's word for the element (`stats.max_hp`). A kind not named shows the fields OME's declarations filter on.
			columns: {
				item: ['category', 'rank', 'attack_element', 'price.buy'],
				unit: [
					'race',
					'sex',
					'starting_level',
					'stats.max_hp',
					'stats.physical_attack',
					'stats.physical_defense',
					'stats.magic_attack',
					'stats.magic_defense',
					'stats.agility',
				],
				skill: ['category', 'equip_cost', 'attack_element_encoded'],
				quest: ['difficulty_stars', 'deadline_days', 'reward_money', 'reward_item_ids'],
				recipe: ['unlock_craftsman_rank', 'unlock_synthesis_rank', 'ingredient_item_ids'],
				stage: ['labyrinth_id', 'floor_number', 'recommended_level', 'boss_flag'],
				world_area: ['area_type', 'travel_days'],
				race: [
					'condition_chance_percent.curse',
					'condition_chance_percent.death_and_fear',
					'condition_chance_percent.charm_and_confusion',
					'condition_chance_percent.paralysis_and_poison',
					'condition_chance_percent.drains',
					'condition_chance_percent.water_acid_and_inflammation',
					'condition_chance_percent.buffs_and_others',
				],
				terrain: ['visibility_class', 'element_id', 'move_cost', 'required_skill_ids'],
				map_object: ['use_limit', 'required_skill_id', 'immunity_skill_ids', 'allowed_unit_ids'],
				card: ['type_id', 'awarded_item_id', 'minimum_money', 'maximum_money'],
			},
		},
		arterial: {
			gameVersion: '2.00.0022',
			thumbnails: {
				card: ['art'],
				item: ['icon'],
				ultimate: ['art'],
				character: ['portrait'],
				character_profile: ['portrait'],
				glossary_entry: ['picture'],
				tip: ['picture'],
			},
			columns: {
				card: ['rarity', 'category', 'cost', 'control', 'attack', 'hp', 'price.buy'],
				item: ['kind', 'rarity', 'price.buy'],
				condition: ['kind', 'attack_change', 'hp_change', 'turn_hp_change'],
				skill: ['kind', 'amount'],
				recipe: ['ingredient_item', 'points', 'least_rank'],
				shop_entry: ['least_chapter', 'least_rank', 'party_character'],
				battle: ['rule', 'opponent_ultimate', 'opponent_ultimate_level'],
				battle_rule: ['turn_limit', 'hand_size', 'deck_size'],
				opponent: ['arena', 'battle', 'reward_item', 'reward_card_row'],
				goal: ['kind', 'reward_item', 'reward_card_row', 'reward_money'],
				area: ['place', 'battle_rule'],
			},
		},
		// As large as OME's understood tables (the user, 2026-11-22), and growing with them.
		himegari: {
			gameVersion: '1.03.0008',
			// An icon numbered from 501 is the append's sheet's (OME's declarations), so each kind lists both.
			thumbnails: {
				unit: ['icon', 'icon_append', 'face', 'sprite'],
				item: ['icon', 'icon_append'],
				skill: ['icon'],
				condition: ['icon'],
				magic_action: ['icon'],
				character_profile: ['portrait'],
				element: ['icon'],
				map_object: ['sprite'],
			},
			linkIcons: ['element'],
			columns: {
				unit: [
					'species_category',
					'sex_category',
					'starting_level',
					'stats.max_hp',
					'stats.physical_attack',
					'stats.physical_defense',
					'stats.magic_attack',
					'stats.magic_defense',
					'stats.speed',
				],
				item: ['category', 'attack_element', 'defense_element'],
				skill: ['category', 'attack_element', 'max_range_encoded'],
				stage: ['number_major', 'number_minor', 'clear_base_spendable_point_reward', 'extra_dungeon_flag'],
				recipe: ['minimum_level', 'point_cost', 'ingredient_item_ids'],
				condition: ['resisted_as', 'can_affect_bosses', 'cleared_by_recover'],
				terrain: ['layout_class', 'required_skill_id'],
				map_object: ['use_limit', 'required_skill_id', 'immunity_skill_id'],
				card: ['type_id', 'awarded_item_id', 'clear_point_bonus', 'condition_id'],
				training_action: ['spirit_delta', 'awarded_skill_id', 'awarded_item_id', 'minimum_progress'],
				magic_action: ['menu_kind', 'cost', 'required_magic_facility_level'],
				character_profile: ['unit_id'],
			},
		},
		verita: {
			gameVersion: '2.00.0025',
			thumbnails: {
				// A party unit has no sprite of its own: it shows its joining title's chibi (OME's declarations).
				unit: ['sprite', 'chibi', 'bestiary'],
				title: ['face'],
				character_profile: ['portrait'],
				area: ['icon'],
				glossary_entry: ['picture'],
				troop: ['sprite'],
				commander: ['sprite'],
				element: ['icon'],
			},
			// An element's links show its icon, as the status screen draws it beside its name.
			linkIcons: ['element'],
		},
		bg0: {
			gameVersion: '2.00.0011',
			// A unit's battle sprite first, an enemy's or the first frame of a party unit's strip (OME's declarations),
			// then the bestiary's portrait and the status screen's; OME's declarations publish no element icon.
			thumbnails: {
				unit: ['sprite', 'party_sprite', 'portrait', 'status'],
				character_profile: ['portrait'],
				glossary_entry: ['picture'],
			},
			columns: {
				unit: [
					'kind',
					'defense_element',
					'base_level',
					'max_hp',
					'attacks',
					'defenses',
					'magic_attacks',
					'magic_defenses',
					'physical_speeds',
				],
				item: ['category', 'class', 'rank', 'attack_element', 'buy_price'],
				treasure: ['items'],
			},
		},
		koukaku: {
			gameVersion: '1.03.0010',
			// A character's unit picture, its face as the unit lists draw it, before the sheet of its small figure in four
			// facings; a troop's picture is its soldiers' sheet. A formation's marker is too faint for a thumbnail.
			thumbnails: {
				character: ['unit', 'sprites'],
				troop: ['picture'],
				map_object: ['picture'],
				character_profile: ['portrait'],
				tip: ['picture'],
			},
			// The pictures a page draws on a dark tile, by kind and picture name, where the game draws them light and half
			// clear over its own ground: a formation's marker, which DRAWUNIT draws under the unit on the battlefield.
			darkPictures: { formation: ['picture'] },
			// Tip 1's picture is the game's card for a page with none (この項目に参考画像はありません), and formation 0's
			// (無陣) marks no squad.
			cards: { tip: 2, formation: 21 },
			columns: {
				character: [
					'kind',
					'element',
					'initial_title',
					'base_level',
					'base_stats.control',
					'base_stats.hp',
					'base_stats.physical_attack',
					'base_stats.physical_defense',
					'base_stats.magic_attack',
					'base_stats.magic_defense',
				],
				title: ['unit_class', 'movement_kind', 'required_level', 'range_bonus', 'special', 'skills'],
				troop: ['kind', 'attribute', 'movement_type', 'command_cost', 'price', 'upkeep_cost', 'passive_skill'],
				skill: ['element', 'effect_kind', 'cost', 'power', 'duration'],
				item: ['kind', 'rank', 'attack_element', 'skill', 'prices.0'],
				part: ['kind', 'rank', 'allowed_characters', 'skill'],
				formation: ['required_squads', 'moves_while_attacking'],
				breed_combination: ['type', 'parents', 'experience_gain'],
				nation: ['start_leader', 'start_capital', 'start_funds', 'start_provisions'],
				route: ['ends'],
				ruse: ['target_kind', 'fund_cost_ranges.0', 'fund_cost_ranges.1', 'friendship_changes.0'],
				quest: ['region', 'first_week', 'prerequisite', 'reward_money.0'],
				map_object: ['kind', 'width', 'depth', 'build_weeks.1', 'costs.1'],
				character_profile: ['line_characters.0'],
			},
		},
		ladea: {
			gameVersion: '2.00.0011',
			// An item's icon, a stone's card and a profile's first form. A character shows the face the game's lists draw;
			// one with no look (OME's declarations: COINIT) falls back to its profile's first form.
			thumbnails: {
				item: ['icon'],
				stone: ['picture'],
				character: ['face', 'status', 'profile', 'battle'],
				character_profile: ['form_1'],
			},
			// An item's prices are one column per shop, which OME's registry does not name, so its list has none.
			columns: {
				character: [
					'race',
					'affinity_type',
					'base_level',
					'base_stats.max_hp',
					'base_stats.max_mp',
					'base_stats.physical_attack',
					'base_stats.physical_defense',
					'base_stats.magic_attack',
					'base_stats.magic_defense',
				],
				item: ['kind', 'class', 'rank', 'attack_element', 'stat_bonuses.physical_attack', 'skill'],
				special_skill: ['kind', 'attack_only'],
				stone: ['cost', 'skills'],
				alchemy_recipe: ['ingredients', 'required_character', 'required_character_level'],
				quest: ['required_item', 'clear_item', 'reward_kinds'],
				unlock: ['kind', 'subject', 'cost', 'prerequisites'],
				condition: ['polarity', 'boss_proof'],
				floor: ['dungeon_first_floor', 'gauge_drain_steps'],
				map_block: ['floor', 'enemy_level'],
				inn_rite: ['gauge_target', 'required_gauge_maximum'],
				character_profile: ['line_characters.0'],
			},
		},
		rhapsody: {
			gameVersion: '1.01.0011',
			// A character's icon, the small figure the unit lists draw (CB…AC), before its face, its battle portrait and its
			// profile's first form; a skill's medal; a board's book.
			thumbnails: {
				character: ['icon', 'face', 'portrait', 'profile'],
				skill: ['icon'],
				world_place: ['picture'],
				character_profile: ['form_1'],
				map_object: ['sprite'],
				board: ['picture'],
			},
			// The loaded tables an entity's page draws as a grid, by kind and table, with the grid's width: record r in row
			// r ÷ width, column r mod width. A character board's cells are ERINIT's 5 × 5 grid, numbered 5 × row + column.
			grids: { character_board: { cell: 5 } },
			columns: {
				character: [
					'race',
					'sex',
					'element',
					'base_level',
					'stats.max_hp',
					'stats.attack',
					'stats.magic',
					'stats.hit',
					'stats.move',
				],
				skill: ['kind', 'subkind', 'element', 'cost', 'max_range'],
				quest: ['stage', 'kind', 'reward_skill'],
				stage: ['zone', 'level', 'prerequisite'],
				map_object: ['skill', 'passable', 'blocks_attacks'],
				board: ['training_cap_gains.hp', 'training_cap_gains.attack', 'training_cap_gains.magic'],
				character_board: ['board', 'hp_gain', 'diagonal_skills'],
				character_profile: ['line_characters.0'],
			},
		},
		sankai: {
			gameVersion: '1.04.0015',
			// A character's face, the text history's (CF…A), before its profile's first form; a class's sheet of its unit's
			// figure (3 × 2 frames) and a ship type's map sheet; a faction's round face (CT…A) before its leader's bust; a
			// ruse's card and a scenario's page.
			thumbnails: {
				character: ['face', 'profile'],
				class: ['sprites'],
				ship_type: ['sprites'],
				item: ['icon'],
				ruse: ['card'],
				faction: ['icon', 'leader'],
				ruin: ['picture'],
				scenario: ['page'],
				glossary_entry: ['picture'],
				character_profile: ['form_1'],
				tip: ['picture'],
				map_object: ['sprite'],
			},
			columns: {
				class: [
					'character',
					'race',
					'domain',
					'attack_type',
					'base_level',
					'max_level',
					'max_troops',
					'base_stats.0',
					'base_stats.4',
					'skill',
				],
				ship_type: [
					'stats.control_cap',
					'stats.movement',
					'stats.legions',
					'stats.reserve_units',
					'stats.bombardment',
					'stats.charge',
					'stats.plunder',
					'stats.durability',
				],
				item: ['kind', 'magic', 'material_grade'],
				magic: ['kind', 'target_side', 'aim_mode', 'area', 'cost'],
				ruse: ['card', 'turns'],
				formation: ['stat_percents.1', 'stat_percents.2', 'stat_percents.4'],
				faction: ['leader', 'flagship_kind', 'start_rank', 'unit_level'],
				legion_set: ['formation', 'classes'],
				ruin: ['dungeon', 'first_turn'],
				ruin_floor: ['legion_set', 'reward_item'],
				map_event: ['chance', 'first_turn', 'class', 'item', 'joining_class'],
				duel: ['kind', 'factions'],
				character_profile: ['line_characters.0'],
			},
		},
		amayui: {
			gameVersion: '1.07.0019',
			// A unit's status face (CA…AB, DRAWSTATUS), before the bestiary's still; an element's badge, its name in colour;
			// a stage's picture on the stage select; a map object's sprite; the information book's pictures.
			thumbnails: {
				unit: ['portrait', 'figure'],
				element: ['icon'],
				stage: ['select'],
				map_object: ['sprite'],
				glossary_entry: ['picture'],
				character_profile: ['picture'],
				topic: ['picture'],
			},
			columns: {
				unit: [
					'race',
					'sex',
					'element',
					'rank',
					'start_level',
					'base_stats.max_hp',
					'base_stats.physical_attack',
					'base_stats.magic_attack',
					'base_stats.agility',
					'exp_reward',
				],
				item: ['category', 'rank', 'element', 'skill', 'prices.0'],
				skill: ['category', 'cost', 'least_range', 'greatest_range', 'area_size', 'exp_reward'],
				condition: ['group', 'ward_skill'],
				equipment_link: ['slot_items', 'skill'],
				stage: ['labyrinth_id', 'floor_number', 'prerequisite_labyrinth_id', 'prerequisite_floor_number'],
				world_area: ['kind'],
				terrain: ['movement_cost', 'required_skill_ids'],
				map_object: ['use_limit', 'required_skill_id', 'side_1_only'],
				card: ['type_id', 'item_id', 'item_count'],
				mission: ['dp_reward', 'money_reward', 'reward_item_id', 'reward_item_count'],
			},
		},
		fuukan: {
			gameVersion: '1.04.0013',
			// A unit's card (CDC…A), before the status screen's picture, which only the characters who join have; an item's
			// icon; a glossary entry's and a profile's picture. A formation's plate writes its name, and a place's tag, an arena
			// match's banner and a trade fact's are strips too wide to read in a list's square, so those show none.
			thumbnails: {
				unit: ['card', 'status'],
				item: ['icon'],
				glossary_entry: ['picture'],
				character_profile: ['picture'],
				formation: [],
				place: [],
				arena_match: [],
				trade_fact: [],
			},
			columns: {
				unit: [
					'race',
					'sex',
					'start_level',
					'level_cap',
					'base_stats.0',
					'base_stats.1',
					'base_stats.2',
					'base_stats.3',
					'base_stats.4',
					'exp_reward',
				],
				item: ['item_class', 'required_skill', 'base_stats.1', 'base_stats.2', 'base_stats.3', 'prices.2'],
				card: ['kind', 'group', 'ranged', 'area_width', 'area_depth', 'power.1', 'power.3', 'heal', 'skill'],
				card_combination: ['ingredient_cards'],
				formation: ['required_item'],
				quest: ['kind', 'place', 'target', 'count', 'reward_gp', 'reward_items'],
				place: ['delivery'],
				arena_match: ['fee', 'repeatable', 'lent_items'],
				arena_prize: ['medal', 'price', 'limit', 'level', 'required_skill', 'required_skill_level'],
				trade_fact: ['kind', 'cost', 'prerequisite', 'amount'],
			},
		},
		tenmei: {
			gameVersion: '1.07.0016',
			// The character book's picture; a unit's and a class's sprite, the first of its standing frames.
			thumbnails: {
				character_profile: ['picture'],
				unit: ['sprite'],
				class: ['sprite'],
			},
			columns: {
				unit: [
					'faction',
					'class',
					'start_level',
					'base_stats.0',
					'base_stats.1',
					'base_stats.2',
					'base_stats.3',
					'base_stats.4',
					'base_stats.5',
				],
				class: [
					'faction',
					'default_weapon',
					'skills',
					'class_change.source_class.0',
					'summon_cost',
					'research_requirement',
				],
				item: [
					'item_class',
					'target_kind',
					'range_maximum',
					'stats.hit',
					'stats.physical_attack',
					'stats.magic_attack',
					'stats.physical_defense',
					'stats.magic_defense',
					'skill',
				],
				skill: [
					'kind',
					'target_kind',
					'sp_cost',
					'stats.hit',
					'stats.physical_attack',
					'stats.magic_attack',
					'heal_amount',
				],
				stage: ['enemy_level', 'turn_limit', 'prerequisite', 'mission.reward_item'],
				awakening_goal: ['level', 'battle', 'skill', 'money'],
				terrain: ['adaptation'],
			},
		},
		labyrinth: {
			gameVersion: '1.03.0010',
			// A unit's list face (CA…AC, DRAWCHP), which only the characters who join have, before the bestiary's figure; a
			// map object's sprite; the information book's pictures. A world area's picture is a strip of its scenery
			// (1600 × 256), too wide to read in a list's square, so it shows none.
			thumbnails: {
				unit: ['portrait', 'figure'],
				map_object: ['sprite'],
				character_profile: ['picture'],
				topic: ['picture'],
				world_area: [],
			},
			columns: {
				unit: [
					'race',
					'sex',
					'element',
					'start_level',
					'base_stats.max_hp',
					'base_stats.physical_attack',
					'base_stats.magic_attack',
					'base_stats.agility',
					'exp_reward',
				],
				item: ['category', 'rank', 'element', 'skill', 'prices.1'],
				skill: ['category', 'least_range', 'greatest_range', 'chance', 'exp_reward'],
				condition: ['group', 'ward_skill'],
				race: [
					'condition_percents.2',
					'condition_percents.3',
					'condition_percents.4',
					'condition_percents.5',
					'condition_percents.6',
				],
				affinity_level: ['percent'],
				bond: ['character_pair', 'element_pair'],
				stage: ['labyrinth_id', 'floor_number', 'prerequisite_labyrinth_id', 'prerequisite_floor_number'],
				terrain: ['movement_cost', 'required_skill_ids'],
				map_object: ['required_skill_id', 'sparing_skill_ids', 'barrier', 'uses_reset_each_visit'],
				card: ['type', 'item_id', 'item_count', 'money_minimum', 'money_maximum'],
				mission: ['kind', 'required_count', 'money_reward', 'reward_item_id', 'reward_item_count'],
				recipe: ['ingredient_items', 'cost', 'character'],
				fortune: ['price', 'effects.experience_percent', 'effects.growth_percent', 'effects.drop_rolls'],
				genma_panel: ['cost'],
			},
		},
	},
};
