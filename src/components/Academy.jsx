import { academy } from '../data/site.js';

export default function Academy() {
  return (
    <section className="sec academy" id="academy" data-dark>
      <div className="wrap">
        <div className="head">
          <h2 className="t-xl fu">Growth Academy.</h2>
          <p className="fu">Free tips on content, editing and growth from the LeeHarvey team. Watch, learn, then let us do it for you.</p>
        </div>
        <div className="ideas">
          {academy.map(a => (
            <a key={a.channel} className="idea fu" href={a.href} target="_blank" rel="noopener">
              <div className="img"><img className="ph" src={a.image} alt={a.alt} /></div>
              <div className="body">
                <small>{a.channel}</small>
                <h3>{a.title} <span>{a.line}</span></h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
