import { newYearUnits } from './controls.js';
import { useEffect, useState } from 'react';

export default function Countdown({ zh = false }) {
	const [remaining, setRemaining] = useState(null);
	useEffect(() => {
		function update() {
			setRemaining(newYearUnits(new Date()));
		}
		update();
		const id = setInterval(update, 1000);
		return () => clearInterval(id);
	}, []);
	const units = zh ? ['天','小时','分钟','秒'] : ['Days','Hours','Minutes','Seconds'];
	return <div role="timer" className="timer" aria-label={zh ? '新年倒计时' : 'Countdown to New Year'}>
		{units.map((unit, i) => (
			<div key={unit}><b>{remaining === null ? '–' : String(remaining[i]).padStart(2,'0')}</b>{unit}</div>
		))}
	</div>;
}
