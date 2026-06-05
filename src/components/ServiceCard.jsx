export default function ServiceCard({ title, desc }) {
  return (
    <div className="p-6 rounded-xl shadow-lg bg-white">
      <h3 className="text-xl font-bold mb-3">
        {title}
      </h3>

      <p>{desc}</p>
    </div>
  );
}