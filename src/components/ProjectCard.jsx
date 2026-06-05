export default function ProjectCard({
  title,
  location,
  price,
}) {
  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h3 className="text-xl font-bold">
        {title}
      </h3>

      <p>{location}</p>

      <p className="font-semibold mt-2">
        {price}
      </p>

    </div>
  );
}