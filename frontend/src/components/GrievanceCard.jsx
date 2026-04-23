import "../styles/dashboard.css";

export default function GrievanceCard({ g, onDelete }) {
  return (
    <div className="card">
      <h4>{g.title}</h4>
      <p>{g.description}</p>
      <p><b>Category:</b> {g.category}</p>
      <p><b>Status:</b> {g.status}</p>
      <button onClick={() => onDelete(g._id)}>Delete</button>
    </div>
  );
}