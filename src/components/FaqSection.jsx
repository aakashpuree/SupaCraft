import Icon from './Icon';

export default function FaqSection({ items, title = 'Questions founders ask', sub, id = 'faq', headingLevel = 2 }) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2';
  return (
    <section className="section" id={id} style={{ borderTop: '1px solid var(--border)' }}>
      <div className="container" style={{ maxWidth: 880 }}>
        <div className="section-head">
          <Heading>{title}</Heading>
          {sub && <p className="sub">{sub}</p>}
        </div>
        <div className="faq-list">
          {items.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <Icon name="chevronDown" size={18} className="faq-chevron" />
              </summary>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
