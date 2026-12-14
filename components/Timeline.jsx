export default function Timeline({ steps }) {
  return (
    <ol className="timeline">
      {steps.map(s => (
        <li key={s.n}>
          <i aria-hidden="true" />
          <b>{s.t}</b>
          <small>{s.date}</small>
        </li>
      ))}
    </ol>
  );
}
