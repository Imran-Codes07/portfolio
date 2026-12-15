import clsx from "clsx";
import type { Status } from "../data";

export default function StatusDot({ status, className }: { status: Status; className?: string }) {
  return <span aria-hidden className={clsx("dot", `dot-${status}`, className)} />;
}
