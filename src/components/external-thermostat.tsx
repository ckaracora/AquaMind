"use client";

import { useId } from "react";
import { PencilLine, UserRound } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";

// "Harici termostata bağlı" işareti (docs/DECISIONS/0051-harici-termostata-bagli-secenegi.md): yalnız üreticisi sabit sıcaklık kontrolü olmadığını
// yazan ısıtıcıda gösterilir. Kullanıcının beyanıdır; doğrulanmış bilgi gibi sunulmaz. Biçim elle girilen değerle aynıdır (karar 0017).
export function ExternalThermostatField({ checked, onChange, initialFocus }: { checked: boolean; onChange: (checked: boolean) => void; initialFocus?: boolean }) {
  const { t } = useI18n();
  const helpId = useId();
  return <div className="rounded-xl border border-aqua/15 bg-aqua/[.05] p-4 sm:col-span-2">
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-xs font-bold text-[#91a3aa] sm:min-h-0">
      <input type="checkbox" name="externalThermostatConnected" checked={checked} onChange={event => onChange(event.target.checked)} aria-describedby={helpId} data-autofocus={initialFocus ? "" : undefined} className="size-5 shrink-0 accent-aqua"/>
      {t.equipment.externalThermostat.label}
    </label>
    <p id={helpId} className="mt-2 text-[11px] sm:text-[10px] text-[#71858d]">{t.equipment.externalThermostat.help}</p>
  </div>;
}

/** Ekipman kartındaki satır: işaretin durumu ve değiştirme düğmesi. */
export function ExternalThermostatRow({ connected, edit }: { connected: boolean; edit: () => void }) {
  const { t } = useI18n();
  const texts = t.equipment.externalThermostat;
  return <div className={`mt-3 flex items-center justify-between gap-3 rounded-xl border p-3 ${connected ? "border-aqua/15 bg-aqua/[.05]" : "border-white/[.08] bg-white/[.025]"}`}>
    <div>
      <p className={`flex items-center gap-1 text-[11px] sm:text-[8px] font-bold uppercase tracking-wider ${connected ? "text-aqua" : "text-[#91a3aa]"}`}>{connected && <UserRound size={10}/>}{texts.title}</p>
      <p className="mt-1 text-[11px] text-[#91a3aa]">{connected ? texts.yours : texts.notMarked}</p>
    </div>
    <button type="button" onClick={edit} aria-label={`${texts.title}: ${texts.change}`} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-lg border border-white/[.08] px-2.5 py-1.5 text-[11px] sm:text-[10px] font-bold text-[#91a3aa] hover:text-aqua sm:min-h-0 sm:min-w-0"><PencilLine size={11}/>{texts.change}</button>
  </div>;
}
