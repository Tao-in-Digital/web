import { filterCards } from './controls.js';
import { useState } from 'react';

export default function CardFilter({ tags, zh, targetId }) {
	const [selected, select] = useState('');
	function filter(value) {
		const cards = document.getElementById(targetId).children;
		filterCards(cards, value);
		select(value);
	}
	return <div className="filters" role="group" aria-label={zh ? '按主题筛选' : 'Filter by topic'}>
		{[['', zh ? '全部' : 'All'], ...tags].map(([value, label]) =>
			<button key={value} type="button" aria-controls={targetId}
				aria-pressed={selected === value} onClick={() => filter(value)}>{label}</button>
		)}
	</div>;
}
