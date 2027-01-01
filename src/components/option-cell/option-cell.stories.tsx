import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Section } from "../../__stories__/helpers";
import { cn } from "../../utils/cn";
import { OPTION_GRID, OptionCell } from "./option-cell";

const options = ["상담 후 결정", "50만 원 이하", "50~100만 원", "100~300만 원", "300만 원 이상"];

const meta = {
  title: "Components/OptionCell",
  component: OptionCell,
  args: { name: "option", value: options[0] },
} satisfies Meta<typeof OptionCell>;
export default meta;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <>
      <Section title="label">
        <div role="radiogroup" aria-label="예산" className={cn(OPTION_GRID, "ez:gap-2")}>
          {options.map((o, i) => (
            <OptionCell key={o} name="budget" value={o} defaultChecked={i === 1} className="ez:min-h-11" />
          ))}
        </div>
      </Section>
      <Section title="label, detail">
        <div role="radiogroup" aria-label="시간" className="ez:grid ez:grid-cols-3 ez:gap-2">
          <OptionCell name="time" value="a" label="11:00" detail="4자리" defaultChecked />
          <OptionCell name="time" value="b" label="14:00" detail="2자리" />
          <OptionCell name="time" value="c" label="17:00" detail="마감" disabled />
        </div>
      </Section>
    </>
  ),
};
