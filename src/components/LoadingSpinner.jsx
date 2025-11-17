export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="flex mt-2" style={{ alignItems: "center" }}>
      <div className="spinner" />
      <span className="text-muted">{label}</span>
    </div>
  );
}
