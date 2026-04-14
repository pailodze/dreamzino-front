import { JSX } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface IColumn<T extends Record<string, any>> {
  key: string;
  label: string;
  render?: (item: T) => JSX.Element | string;
  align?: "center" | "start" | "end";
}
