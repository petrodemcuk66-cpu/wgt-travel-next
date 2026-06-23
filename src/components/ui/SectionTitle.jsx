export default function SectionTitle({ tag, title, text, light = false }) {
  return (
    <div className="sectionHead">
      <div>
        <p className="tag">{tag}</p>
        <h2 className={light ? 'displayTitle light' : 'displayTitle'} dangerouslySetInnerHTML={{ __html: title }} />
      </div>
      {text ? <p className="sectionText">{text}</p> : null}
    </div>
  );
}
