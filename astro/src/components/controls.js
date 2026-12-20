export function filterCards(cards, topic) {
	for (const card of cards) card.hidden = Boolean(topic && card.dataset.topic !== topic);
}

export function newYearUnits(now) {
	const next = new Date(now.getFullYear() + 1, 0, 1);
	const seconds = Math.ceil((next.getTime() - now.getTime()) / 1000);
	return [
		Math.floor(seconds / 86400),
		Math.floor(seconds / 3600) % 24,
		Math.floor(seconds / 60) % 60,
		seconds % 60
	];
}
