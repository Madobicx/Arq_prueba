import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import type { ReactNode } from "react";

export default function CategoriesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {/* <Header /> */}
      {/* <BackToTopButton /> */}
      {children}
      {/* <Footer /> */}
    </>
  );
}
