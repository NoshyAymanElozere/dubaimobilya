import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

// This layout is for the root, middleware handles locale routing
export default function RootLayout({ children }: Props) {
  return children;
}
