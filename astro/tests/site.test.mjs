import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const prd = read('docs/prd.md');
const section = name => prd.split(new RegExp('^#{2,3} ' + name + '.*$', 'm'))[1].split('\n##')[0].trim();

test('English site includes the complete mission and approach', () => {
	const home = read('dist/index.html');
	assert.ok(home.includes(section('Slogan').replace(' Wisdom', ' <em>Wisdom') + '</em>'));
	for (const paragraph of ['Mission','Vision','Background'].flatMap(name => section(name).split(/\n\s*\n/))) {
		const html = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
		assert.ok(home.includes(html), paragraph);
	}
	const items = section('Approach').split('\n- ').slice(1);
	assert.equal(items.length, 5);
	for (const item of items) {
		assert.ok(home.includes(item), item);
		assert.ok(read('dist/approach/index.html').includes(item), item);
	}
});

for (const prefix of ['', 'zh/']) {
	for (const route of ['', 'approach/', 'contact/']) {
		test('/' + prefix + route + ' has localized navigation and contact details', () => {
			const page = read('dist/' + prefix + route + 'index.html');
			const footer = page.split('<footer')[1];
			assert.ok(footer.includes('mailto:info@taoin.digital'));
			const locations = prefix
				? ['加拿大', '香港', '中国']
				: ['Canada', 'Hong Kong', 'China'];
			assert.deepEqual(Array.from(footer.matchAll(/<span>([^<]+)<\/span>/g), m => m[1]), locations);
			assert.doesNotMatch(footer, /Markham|Commerce Valley/);
			assert.ok(footer.includes('2026'));
			assert.ok(page.includes('href="/' + (prefix ? '' : 'zh/') + route + '" lang='));
			assert.ok(page.includes('id="subscribe"'));
			if (!route) {
				assert.ok(page.includes('id="vision"') && page.includes('id="background"'));
				const mission = page.split('id="mission"')[1].split('</section>')[0];
				assert.equal(mission.match(/<p>/g)?.length, 3);
				assert.equal(mission.match(/<strong>/g)?.length, 1);
			}
		});
	}
}

import { filterCards, newYearUnits } from '../src/components/controls.js';

test('switch topics and restore all cards', () => {
	const cards = ['practice', 'learning'].map(topic => ({dataset:{topic}}));
	for (const [topic, hidden] of [['practice',[false,true]], ['learning',[true,false]], ['',[false,false]]]) {
		filterCards(cards, topic);
		assert.deepEqual(cards.map(card => card.hidden), hidden);
	}
});

test('countdown ticks and resets at local midnight', () => {
	assert.deepEqual(newYearUnits(new Date(2026,11,31,23,59,58)), [0,0,0,2]);
	assert.deepEqual(newYearUnits(new Date(2026,11,31,23,59,59)), [0,0,0,1]);
	assert.deepEqual(newYearUnits(new Date(2027,0,1)), [365,0,0,0]);
});
