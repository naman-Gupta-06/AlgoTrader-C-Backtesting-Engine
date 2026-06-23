function TradeList({ tradePnLs }) {
    return (
        <div>
            <h2>Trades</h2>

            <div>
                {tradePnLs.map((pnl, index) => (
                    <p key={index}>
                        Trade {index + 1}: {pnl.toFixed(4)}
                    </p>
                ))}
            </div>
        </div>
    );
}

export default TradeList;