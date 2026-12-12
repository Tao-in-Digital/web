import { useState } from 'react';

export default function CardFilter({ tags, targetId, zh = false }) {
	const [activeTag, setActiveTag] = useState('all');
	const filters = [{ value: 'all', label: zh ? '全部' : 'All' }, ...tags];

	const selectTag = (tag) => {
		const grid = document.getElementById(targetId);
		if (!grid) return;
		for (const card of grid.querySelectorAll('[data-filter-tags]')) {
			card.hidden = tag !== 'all' && !card.dataset.filterTags.split(' ').includes(tag);
		}
		setActiveTag(tag);
	};

	return (
		<div className="card-filter" role="group" aria-label={zh ? '按受众筛选' : 'Filter cards by audience'} aria-controls={targetId}>
			{filters.map(({ value, label }) => (
				<button
					className="filter-button"
					type="button"
					aria-pressed={activeTag === value}
					key={value}
					onClick={() => selectTag(value)}
				>
					{label}
				</button>
			))}
			<style>{`
				.card-filter {
					display: flex;
					flex-wrap: wrap;
					gap: 0.75rem;
					margin-top: 1.5rem;
				}
				.filter-button {
					padding: 0.5rem 0.9rem;
					border: 1px solid var(--line, #b9d4dc);
					border-radius: 999px;
					background: var(--paper, #f8fcfd);
					color: var(--ink, #123249);
					cursor: pointer;
					font: inherit;
				}
				.filter-button[aria-pressed="true"] {
					border-color: var(--accent, #0059a0);
					background: var(--accent, #0059a0);
					color: var(--paper, #f8fcfd);
				}
				.filter-button:focus-visible {
					outline: 2px solid var(--accent, #0059a0);
					outline-offset: 3px;
				}
			`}</style>
		</div>
	);
}
