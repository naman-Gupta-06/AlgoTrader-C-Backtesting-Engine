function MetricCard({ title, value }) {
    return (
        <div
            style={{
                border: "1px solid #444",
                borderRadius: "8px",
                padding: "16px",
                minWidth: "180px"
            }}
        >
            <h3>{title}</h3>
            <p>{value}</p>
        </div>
    );
}

export default MetricCard;