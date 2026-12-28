import { CONTACT_INFO } from '@/app/lib/contact-info';
import { Dictionary } from '@/app/lib/dictionary.models';
import { ButtonLink } from './ui/Button';
import { Icon } from './ui/Icon';

interface WhatsAppReservationProps {
  dict: Dictionary;
  locale: string;
}

const WHATSAPP_MESSAGES: Record<string, string> = {
  es: 'Hola! Me gustaría hacer una reserva en Restaurante Banys La Gavina. ¿Podrían ayudarme?',
  en: 'Hello! I would like to book a table at Restaurant Banys La Gavina. Could you help me?',
  ca: 'Hola! M\'agradaria fer una reserva al Restaurant Banys La Gavina. Em podríeu ajudar?',
  de: 'Hallo! Ich möchte einen Tisch im Restaurant Banys La Gavina reservieren. Können Sie mir helfen?',
  nl: 'Hallo! Ik wil graag een tafel reserveren bij Restaurant Banys La Gavina. Kunnen jullie mij helpen?',
};

export default function WhatsAppReservation({ dict, locale }: WhatsAppReservationProps) {
  if (!dict.contact?.whatsapp) return null;

  const message = WHATSAPP_MESSAGES[locale] || WHATSAPP_MESSAGES.es;
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
  const { whatsapp } = dict.contact;

  return (
    <div>
      <p className="text-sm leading-relaxed text-sea-700/80">{whatsapp.description}</p>
      <ButtonLink
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 w-full"
      >
        <Icon name="chat" className="h-4 w-4" />
        {whatsapp.button}
      </ButtonLink>
    </div>
  );
}
