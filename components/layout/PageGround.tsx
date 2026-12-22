/** The flat field and film grain shared by every page. */
export default function PageGround() {
  return (
    <div className="page-ground" aria-hidden="true">
      <div className="page-ground-grain" />
    </div>
  );
}
