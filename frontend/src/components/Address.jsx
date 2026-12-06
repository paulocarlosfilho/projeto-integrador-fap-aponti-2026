// Link só fica clicável quando o app está Online.
export default function Address({ app }) {
  const url = `http://localhost:${app.port}`;
  if (app.st !== "online") return <span className="text-mu">{url}</span>;
  return (
    <a className="font-semibold text-[#8fa3ff] hover:underline" href={url} target="_blank" rel="noopener noreferrer">
      {url}
    </a>
  );
}
