import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useRef } from "react";
import { CartConfirmBar, CartConfirmPanel, type CartAdded, type CartSum, type ConfirmSurface } from "./index";

const meta: Meta = { title: "Blocks/CartConfirm", parameters: { layout: "padded" } };
export default meta;

const added: CartAdded = { name: "자몽청", option: "500ml", photo: "/sample/p1.jpg", quantity: 1, amount: 18000 };

function PanelExample({ cart, surface }: { cart?: CartSum; surface?: ConfirmSurface }) {
  const anchor = useRef<HTMLDivElement>(null);
  return (
    <div ref={anchor} className="ez:ml-auto ez:h-80 ez:w-full ez:max-w-112">
      <CartConfirmPanel anchor={anchor} added={added} cart={cart} surface={surface} onClose={() => {}} />
    </div>
  );
}

export const Panel: StoryObj = { render: () => <PanelExample cart={{ count: 3, total: 57000 }} /> };

export const PanelRaised: StoryObj = { render: () => <PanelExample cart={{ count: 3, total: 57000 }} surface="raised" /> };

export const PanelWithoutSum: StoryObj = { render: () => <PanelExample /> };

export const Bar: StoryObj = {
  globals: { viewport: { value: "mobile1" } },
  render: () => (
    <div className="ez:flex">
      <CartConfirmBar added={added} onClose={() => {}} />
    </div>
  ),
};
