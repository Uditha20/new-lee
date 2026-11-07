import { platforms } from '../data/site.js';

export default function Platforms() {
  return (
    <section className="sec platforms" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <h2 className="t-l fu">Everywhere your<br />customers are.</h2>
          <p className="fu">We plan, create and manage content across up to five platforms at once, and build the websites they all point to.</p>
        </div>
        <div className="logos fu">
          {platforms.map(name => <div key={name}>{name}</div>)}
        </div>
      </div>
    </section>
  );
}
