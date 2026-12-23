export default function ErrorList({ errors }) {
  if (errors.length === 0) return null;

  return (
    <div className="alert alert-danger">
      {errors.map((error) => (
        <p className="mb-0" key={error}>{error}</p>
      ))}
    </div>
  );
}