function SummaryCard({ title, value, description, color }) {
  return (
    <div className="summary-card">
      <div className={`card-icon ${color}`}>
        {title === "Total Courses" && "📚"}
        {title === "Completed Courses" && "✅"}
        {title === "Pending Courses" && "⏳"}
      </div>

      <h3>{title}</h3>

      <h2>{value}</h2>

      <p>{description}</p>
    </div>
  );
}

export default SummaryCard;