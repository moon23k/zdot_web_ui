import { Button } from "../../components/button";
import { cn } from "../../utils/cn";
import { focusRing } from "../../utils/styles";
import { Bar, BlankButton } from "../kit";
import { DateInput, DateText, GuestSelect, NightsText, SelectedDot, StayForm } from "./booking";
import { STAY_TITLE } from "./shared";
import type { StaySearch } from "./types";

export type SearchSkin = {
  shell: string;
  cell: string;
  focus: string;
  guest: string;
  label: string;
  value: string;
  nights: string;
  dot: string;
  sep: string;
  pick: string;
  go: string;
};

export const FIELD_SKIN: SearchSkin = {
  shell: "ez:grid ez:grid-cols-2 ez:items-center ez:gap-2 ez:rounded-md ez:bg-surface-alt ez:p-3 ez:lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]",
  cell: "ez:relative ez:grid ez:min-w-0 ez:content-center ez:gap-site-text ez:rounded-sm ez:bg-surface ez:px-3.5 ez:py-3 ez:text-fg",
  focus: "ez:has-focus-visible:outline-2 ez:has-focus-visible:outline-offset-2 ez:has-focus-visible:outline-fg",
  guest: "ez:col-span-2 ez:lg:col-span-1",
  label: "ez:text-site-small ez:text-muted",
  value: "ez:flex ez:flex-wrap ez:items-baseline ez:gap-x-2 ez:break-keep ez:text-site-lead",
  nights: "ez:text-site-small ez:text-muted",
  dot: "ez:absolute ez:top-3.5 ez:right-3.5",
  sep: "ez:text-muted",
  pick: "ez:text-site-lead ez:text-fg",
  go: "ez:col-span-2 ez:h-11.5 ez:min-h-0 ez:px-6 ez:lg:col-span-1 ez:lg:mr-2 ez:lg:ml-3",
};

const pickBase = cn("ez:m-0 ez:ml-1 ez:cursor-pointer ez:appearance-none ez:border-0 ez:bg-transparent ez:p-0 ez:font-body", focusRing);

export function DateField({ which, nights, skin = FIELD_SKIN, className }: { which: "check_in" | "check_out"; nights?: boolean; skin?: SearchSkin; className?: string }) {
  return (
    <label className={cn(skin.cell, skin.focus, className)}>
      <span className={skin.label}>{which === "check_in" ? STAY_TITLE.dateIn : STAY_TITLE.dateOut}</span>
      <span className={skin.value}>
        <DateText which={which} emptyClassName="ez:text-muted" />
        {nights && <NightsText className={skin.nights} />}
      </span>
      {which === "check_in" && <SelectedDot className={skin.dot} />}
      <DateInput which={which} />
    </label>
  );
}

export function GuestField({ skin = FIELD_SKIN, className }: { skin?: SearchSkin; className?: string }) {
  return (
    <div className={cn(skin.cell, className)}>
      <span className={skin.label}>{STAY_TITLE.guests}</span>
      <span className={skin.value}>
        <span className="ez:inline-flex ez:items-baseline">
          {STAY_TITLE.adults}
          <GuestSelect who="adults" className={cn(pickBase, skin.pick)} />
        </span>
        <span aria-hidden="true" className={skin.sep}>
          ·
        </span>
        <span className="ez:inline-flex ez:items-baseline">
          {STAY_TITLE.children}
          <GuestSelect who="children" className={cn(pickBase, skin.pick)} />
        </span>
      </span>
    </div>
  );
}

export function BlankField({ label, skin = FIELD_SKIN, className }: { label: string; skin?: SearchSkin; className?: string }) {
  return (
    <div className={cn(skin.cell, className)}>
      <span className={skin.label}>{label}</span>
      <span className={skin.value}>
        <Bar size="short" />
      </span>
    </div>
  );
}

export function SearchBar({
  max,
  initial,
  action,
  label = STAY_TITLE.find,
  variant,
  skin = FIELD_SKIN,
  className,
}: {
  max: number;
  initial?: StaySearch | null;
  action?: string | null;
  label?: string;
  variant?: "outline";
  skin?: SearchSkin;
  className?: string;
}) {
  return (
    <StayForm max={max} initial={initial} action={action ?? undefined} className={cn(skin.shell, className)}>
      <DateField which="check_in" skin={skin} />
      <DateField which="check_out" nights skin={skin} />
      <GuestField skin={skin} className={skin.guest} />
      <Button type="submit" variant={variant} className={skin.go}>
        {label}
      </Button>
    </StayForm>
  );
}

export function BlankSearchBar({ skin = FIELD_SKIN, className, goClassName }: { skin?: SearchSkin; className?: string; goClassName?: string }) {
  return (
    <div className={cn(skin.shell, className)}>
      <BlankField label={STAY_TITLE.dateIn} skin={skin} />
      <BlankField label={STAY_TITLE.dateOut} skin={skin} />
      <BlankField label={STAY_TITLE.guests} skin={skin} className={skin.guest} />
      <BlankButton variant="outline" className={cn(skin.go, "ez:text-muted", goClassName)}>
        {STAY_TITLE.find}
      </BlankButton>
    </div>
  );
}
