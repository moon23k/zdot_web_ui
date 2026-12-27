import type { ReactNode } from "react";
import type { Row } from "../sections/kit";

export type DetailData = {
  title?: string;
  body?: string;
  status?: string;
  rows?: Row[];
  ship?: string;
  info?: { title: string; node: ReactNode; open?: boolean }[];
  estimate?: { href?: string };
  photo_reviews?: string[];
};
