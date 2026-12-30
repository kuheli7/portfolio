import { MicIcon } from "./icons";

// VoiceNav has no screenshots on purpose (real browsing shows personal details), so this is a drawing of the idea:
// you say a phrase, it reads the prices next to each result, and clicks the cheapest one.
const rows = [
  { name: "Steel water bottle, 1 L", price: "₹549" },
  { name: "Insulated bottle, 750 ml", price: "₹399", pick: true },
  { name: "Glass bottle with sleeve", price: "₹629" },
];

export function VoiceNavArt() {
  return (
    <div className="relative flex sm:aspect-[16/10] w-full flex-col justify-center gap-3 bg-lilac p-4 sm:p-6">
      <div className="flex items-center gap-2.5 self-start rounded-2xl rounded-bl-sm bg-surface px-3.5 py-2 shadow-sm">
        <span className="grid size-7 place-items-center rounded-full shrink-0 bg-lilac text-sm text-btn">
          <MicIcon />
        </span>
        <span className="text-sm font-medium sm:text-base">“open the cheapest one”</span>
      </div>
      <ul className="space-y-2">
        {rows.map((row) => (
          <li
            key={row.name}
            data-pick={row.pick}
            className="relative flex items-center justify-between gap-3 rounded-xl border border-line bg-surface data-[pick=true]:border-btn px-3.5 py-2 text-sm"
          >
            <span className="font-medium">{row.name}</span>
            <span className="shrink-0 font-medium text-soft">{row.price}</span>
          </li>
        ))}
      </ul>
      <p className="text-sm">Illustration · runs on a local model, nothing leaves your computer</p>
    </div>
  );
}
