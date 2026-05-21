export default function SectionLabel({ children, center }) {
  return (
    <div className="slabel" style={{ justifyContent: center ? 'center' : 'flex-start' }}>
      {children}
    </div>
  );
}