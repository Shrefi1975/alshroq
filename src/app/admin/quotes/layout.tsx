import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "لوحة الطلبات الداخلية",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminQuotesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
