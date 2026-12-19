import WhatsAppIcon from "./WhatsAppIcon";
import { whatsappLink } from "../content/site";

export default function WhatsAppFloat() {
    return (
        <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="whatsapp-float-button"
            aria-label="Chat with Akhil & Co. on WhatsApp"
            className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-105"
        >
            <WhatsAppIcon className="h-6 w-6" />
        </a>
    );
}
