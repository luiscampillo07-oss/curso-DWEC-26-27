import type { Ticket } from "../types/ticket";
import PriceTag from "./PriceTag";

type TicketInfoPops = {
  ticket: Ticket[];
};

function TicketInfo({ ticket }: TicketInfoPops) {
  return (
    <section className="grid gap-4 p-4">
      {ticket.map((t) => (
        <article key={t.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
          <h3 className="font-semibold">{t.name}</h3>
          <PriceTag amount={t.price} />
          {t.left === 0 ? (
            <span className="text-red-600">Agotadas</span>
          ) : (
            <span className="text-slate-600">Quedan {t.left}</span>
          )}
        </article>
      ))}
    </section>
  );
}

export default TicketInfo;
