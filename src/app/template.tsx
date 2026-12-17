import type { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return <div className="studio-enter">{children}</div>;
}
