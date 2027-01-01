import type { ReactNode } from "react";
import { Icon } from "../../components/icon";
import { cn } from "../../utils/cn";
import { iconStroke } from "../../components/icon/icon";
import { OptionCell } from "../../components/option-cell";
import { PageTitle } from "../../components/page-title";

export function FormLayout({ title, "aria-label": label, children }: { title?: string; "aria-label"?: string; children: ReactNode }) {
  return (
    <div
      data-slot="form-layout"
      role={label ? "group" : undefined}
      aria-label={label}
      className="ez:grid ez:gap-10 ez:pt-4 ez:text-fg ez:lg:grid-cols-[420px_minmax(0,1fr)] ez:lg:items-start ez:lg:gap-24 ez:lg:pt-10"
    >
      {title && (
        <div className="ez:lg:sticky ez:lg:top-22">
          <PageTitle data-el={undefined}>{title}</PageTitle>
        </div>
      )}
      <div className={cn("ez:grid ez:min-w-0 ez:gap-10 ez:lg:gap-12", !title && "ez:lg:col-start-2")}>{children}</div>
    </div>
  );
}

export function ChoiceList({
  name,
  label,
  options,
  required,
  value,
  defaultValue,
  onChange,
}: {
  name: string;
  label: string;
  options: string[];
  required?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="ez:grid ez:grid-cols-2 ez:gap-2 ez:md:col-span-2 ez:md:grid-cols-3">
      {options.map((o, i) => (
        <OptionCell
          key={o}
          name={name}
          value={o}
          required={required && i === 0}
          checked={value === undefined ? undefined : value === o}
          defaultChecked={value === undefined && defaultValue !== undefined ? defaultValue === o : undefined}
          onChange={() => onChange?.(o)}
          className="ez:min-h-14 ez:py-3 ez:text-site-body ez:has-checked:bg-primary-tint"
        />
      ))}
    </div>
  );
}

function PhotoInput({ label, disabled, onPick }: { label: string; disabled?: boolean; onPick: (files: File[]) => void }) {
  return (
    <input
      type="file"
      accept="image/jpeg,image/png,image/webp"
      multiple
      disabled={disabled}
      aria-label={label}
      className="ez:sr-only"
      onChange={(e) => {
        const files = [...(e.target.files ?? [])];
        e.target.value = "";
        onPick(files);
      }}
    />
  );
}

export function DropZone({
  label,
  previews,
  disabled,
  onPick,
}: {
  label: string;
  previews: string[];
  disabled?: boolean;
  onPick: (files: File[]) => void;
}) {
  return (
    <div className="ez:flex ez:flex-wrap ez:items-stretch ez:gap-3 ez:md:col-span-2">
      {previews.map((src) => (
        <img key={src} src={src} alt="" className="ez:size-24 ez:rounded-sm ez:object-cover" />
      ))}
      <label
        className={cn(
          "ez:flex ez:min-h-24 ez:min-w-60 ez:flex-1 ez:cursor-pointer ez:items-center ez:justify-center ez:gap-x-2.5 ez:rounded-md ez:border ez:border-dashed ez:border-site-faint ez:p-7 ez:text-site-note ez:text-muted ez:has-focus-visible:outline-2 ez:has-focus-visible:outline-primary",
          disabled && "ez:cursor-not-allowed ez:border-site-line ez:bg-off ez:text-off-ink",
        )}
      >
        <PhotoInput label={label} disabled={disabled} onPick={onPick} />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={iconStroke(20)} aria-hidden="true" className="ez:size-5">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="1.6" />
          <path d="M21 16l-5-5-9 9" />
        </svg>
        {label}
      </label>
    </div>
  );
}

const photoSlot = "ez:box-border ez:size-16 ez:rounded-sm ez:border ez:border-dashed ez:border-site-faint";

export function PhotoAttach({
  label = "사진 첨부",
  count,
  max,
  previews,
  disabled,
  onPick,
  onRemove,
}: {
  label?: string;
  count: number;
  max: number;
  previews: { key: string; src: string }[];
  disabled?: boolean;
  onPick: (files: File[]) => void;
  onRemove: (key: string) => void;
}) {
  return (
    <div data-slot="photo-attach" className="ez:flex ez:items-center ez:gap-3">
      <ul className="ez:m-0 ez:flex ez:list-none ez:flex-wrap ez:gap-3 ez:p-0">
        {count < max && (
          <li>
            <label
              className={cn(
                photoSlot,
                "ez:relative ez:flex ez:cursor-pointer ez:items-center ez:justify-center ez:text-muted ez:has-focus-visible:outline-2 ez:has-focus-visible:outline-offset-2 ez:has-focus-visible:outline-primary",
                disabled && "ez:cursor-not-allowed ez:border-site-line ez:bg-off ez:text-off-ink",
              )}
            >
              <PhotoInput label={label} disabled={disabled} onPick={onPick} />
              <Icon name="plus" />
            </label>
          </li>
        )}
        {previews.map((p, i) => (
          <li key={p.key} className="ez:relative">
            <img src={p.src} alt="" className="ez:block ez:size-16 ez:rounded-sm ez:object-cover" />
            <button
              type="button"
              aria-label={`사진 ${i + 1} 지우기`}
              onClick={() => onRemove(p.key)}
              className="ez:absolute ez:-top-2 ez:-right-2 ez:inline-flex ez:size-6 ez:cursor-pointer ez:items-center ez:justify-center ez:rounded-full ez:border ez:border-solid ez:border-site-line ez:bg-surface ez:p-0 ez:text-fg ez:hover:border-muted"
            >
              <Icon name="x" size="sm" />
            </button>
          </li>
        ))}
        {Array.from({ length: Math.max(0, max - count - 1) }, (_, i) => (
          <li key={`slot-${i}`} aria-hidden="true" className={photoSlot} />
        ))}
      </ul>
      <span className="ez:text-site-small ez:text-muted">
        {count}/{max}
      </span>
    </div>
  );
}
