import type { FloatingKonsultasiProps } from "@/components/layouts/floating-konsultasi";

// The description starts with the visible label so voice control can match it
// (WCAG 2.5.3 Label in Name).
export const floatingKonsultasiDefault = (konsultasiUrl: string) =>
  ({
    label: "Konsultasi Gratis",
    description: "Konsultasi Gratis via WhatsApp",
    href: konsultasiUrl,
  }) satisfies FloatingKonsultasiProps;
