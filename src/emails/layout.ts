import { SITE } from "@/lib/constants";

type LayoutArgs = {
  preview: string;
  heading: string;
  bodyHtml: string;
  cta?: { label: string; url: string };
  footerNote?: string;
};

/**
 * Shared, email-client-safe HTML shell built with inline styles and tables.
 * No external CSS — maximizes deliverability/rendering across clients.
 */
export function emailLayout({
  preview,
  heading,
  bodyHtml,
  cta,
  footerNote,
}: LayoutArgs): string {
  const ctaHtml = cta
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0;">
        <tr>
          <td align="center" bgcolor="#6d28d9" style="border-radius:10px;">
            <a href="${cta.url}" target="_blank"
              style="display:inline-block;padding:14px 28px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:10px;">
              ${cta.label}
            </a>
          </td>
        </tr>
      </table>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="light dark" />
<title>${heading}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;padding:32px 12px;">
  <tr>
    <td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ececf1;">
        <tr>
          <td style="background:linear-gradient(135deg,#6d28d9,#9333ea);padding:28px 32px;">
            <span style="font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:bold;color:#ffffff;letter-spacing:0.3px;">${SITE.name}</span>
          </td>
        </tr>
        <tr>
          <td style="padding:36px 32px 12px 32px;">
            <h1 style="margin:0 0 16px 0;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:1.3;color:#18181b;">${heading}</h1>
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#3f3f46;">${bodyHtml}</div>
            ${ctaHtml}
          </td>
        </tr>
        <tr>
          <td style="padding:24px 32px 32px 32px;border-top:1px solid #ececf1;">
            <p style="margin:0 0 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#71717a;">
              ${footerNote ?? "You received this email because you signed up at " + SITE.name + "."}
            </p>
            <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#a1a1aa;">
              © ${new Date().getFullYear()} ${SITE.name}. ${SITE.tagline}.
            </p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}
