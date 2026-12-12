import { useEffect, useState } from 'react';

/**
 * @param {{ targetDate?: string, label?: string, zh?: boolean }} props
 */
export default function Countdown({ targetDate, label = 'Event', zh = false }) {
	// With no event date, use the next January 1 in the visitor’s time zone.
	const targetTime = targetDate === undefined ? null : new Date(targetDate).getTime();
	const [now, setNow] = useState(null);

	useEffect(() => {
		if (targetTime !== null && !Number.isFinite(targetTime)) return;

		const update = () => {
			const currentTime = Date.now();
			setNow(currentTime);
			if (targetTime !== null && currentTime >= targetTime) window.clearInterval(timer);
		};

		const timer = window.setInterval(update, 1000);
		update();
		return () => window.clearInterval(timer);
	}, [targetTime]);

	if (targetTime !== null && !Number.isFinite(targetTime)) {
		return <p role="alert">{zh ? '请设置有效的倒计时日期。' : 'Countdown requires a valid target date.'}</p>;
	}

	const deadline = targetTime ?? (now === null ? 0 : new Date(new Date(now).getFullYear() + 1, 0, 1).getTime());
	const remainingSeconds = now === null ? null : Math.max(0, Math.ceil((deadline - now) / 1000));
	const time = [
		[zh ? '天' : 'Days', remainingSeconds === null ? '--' : Math.floor(remainingSeconds / 86400)],
		[zh ? '小时' : 'Hours', remainingSeconds === null ? '--' : Math.floor((remainingSeconds % 86400) / 3600)],
		[zh ? '分钟' : 'Minutes', remainingSeconds === null ? '--' : Math.floor((remainingSeconds % 3600) / 60)],
		[zh ? '秒' : 'Seconds', remainingSeconds === null ? '--' : remainingSeconds % 60],
	];

	return (
		<div className="countdown" role="timer" aria-label={zh ? `${label}倒计时` : `${label} countdown`} aria-live="off">
			{time.map(([unit, value]) => (
				<div className="countdown-unit" key={unit}>
					<span className="countdown-value">{typeof value === 'number' ? String(value).padStart(2, '0') : value}</span>
					<span className="countdown-label">{unit}</span>
				</div>
			))}
			<style>{`
				.countdown {
					display: grid;
					grid-template-columns: repeat(4, minmax(0, 1fr));
					gap: 0.75rem;
					max-width: 32rem;
				}
				.countdown-unit {
					display: grid;
					gap: 0.25rem;
					padding: 1rem 0.5rem;
					border: 1px solid var(--line, #b9d4dc);
					border-radius: 0.75rem;
					background: var(--paper, #f8fcfd);
					text-align: center;
				}
				.countdown-value {
					color: var(--accent, #0059a0);
					font-size: clamp(1.5rem, 5vw, 2.5rem);
					font-variant-numeric: tabular-nums;
					font-weight: 700;
					line-height: 1;
				}
				.countdown-label { font-size: 0.75rem; }
				@media (max-width: 24rem) {
					.countdown { gap: 0.35rem; }
					.countdown-unit { padding-inline: 0.25rem; }
				}
			`}</style>
		</div>
	);
}
