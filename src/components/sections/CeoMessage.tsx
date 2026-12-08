import { Icon } from '../svg/Icons';
import Reveal from '../ui/Reveal';

export default function CeoMessage() {
  return (
    <section className="section ceo">
      <div className="container">
        <Reveal>
          <div className="ceo-inner">
            <span className="ceo-quote-mark" aria-hidden="true">
              <Icon name="quote" size={44} />
            </span>
            <blockquote className="ceo-quote">
              <p>
                "At MTB Lifts, we are committed to transforming vertical transportation through
                innovative technology, precision engineering, and dependable service. Our mission is
                to deliver safe, efficient, and future-ready elevator solutions that enhance the
                everyday experience of our customers."
              </p>
              <footer className="ceo-footer">
                <span className="ceo-name">CEO Message</span>
                <span className="ceo-company">MTB Lifts Private Limited</span>
              </footer>
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
