import { achievementsCopy } from "@/app/data/achievements";

// Marca de revisión para datos sin confirmar. Desaparece sola cuando se
// borra `toVerify` del dato en data/achievements.ts.
export function VerifyMark({ notes }: { notes?: string[] }) {
  if (!notes?.length) return null;
  return (
    <div
      lang="es"
      className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900"
    >
      <span className="font-bold">{achievementsCopy.toVerify}</span>
      <ul className="mt-1 list-disc pl-4">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}
