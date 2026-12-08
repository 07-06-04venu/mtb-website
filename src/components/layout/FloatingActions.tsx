import { WhatsAppIcon, Icon } from '../svg/Icons';
import { company, whatsappLink } from '../../data/company';

/** Floating quick-contact actions (WhatsApp + phone), fixed bottom-right. */
export default function FloatingActions() {
  return (
    <div className="fab-cluster" aria-label="Quick contact">
      <a
        className="fab fab--phone"
        href={company.tel}
        aria-label={`Call MTB Lifts on ${company.phoneDisplay}`}
        title={`Call ${company.phoneDisplay}`}
      >
        <Icon name="phone" size={22} />
      </a>
      <a
        className="fab fab--whatsapp"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MTB Lifts on WhatsApp"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={26} />
      </a>
    </div>
  );
}
