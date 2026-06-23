function StrategySelector({ strategy, setStrategy, onRun }) {
	return (
		<div>
			<select value={strategy} onChange={(e) => setStrategy(e.target.value)}>
				<option value="SMA">SMA</option>

				<option value="RSI">RSI</option>

				<option value="MACD">MACD</option>
			</select>

			<button onClick={onRun}>Run Backtest</button>
		</div>
	);
}

export default StrategySelector;
