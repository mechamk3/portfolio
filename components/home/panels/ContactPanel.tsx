import { GITHUB_URL, LINKEDIN_URL } from "@/lib/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons/socials";

import CopyEmailButton from "./CopyEmailButton";
import type { PanelProps } from "./types";

export default function ContactPanel({ t }: PanelProps) {
  const { email, github, linkedin } = t.contact.channels;
  const channels = [
    {
      href: `mailto:${email.value}`,
      title: email.label,
      link: email.value,
      icon: MailIcon,
      iconClass: "text-[#EA4335]",
      copy: { label: email.copy, copied: email.copied },
    },
    { href: GITHUB_URL, title: github.label, link: github.value, icon: GitHubIcon, iconClass: "text-[#181717] dark:text-white", external: true },
    { href: LINKEDIN_URL, title: linkedin.label, link: linkedin.value, icon: LinkedInIcon, iconClass: "text-[#0A66C2]", external: true },
  ];

  return (
    <ul className="flex flex-col gap-5">
      {channels.map(({ href, title, link, icon: Icon, iconClass, external, copy }) => (
        <li key={title} className="flex items-center gap-3">
          <Icon className={`size-5 shrink-0 ${iconClass}`} />
          <span className="inline-flex min-w-0 items-center gap-1">
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              dir="ltr"
              className="link text-ink-2"
            >
              {link}
            </a>
            {copy && <CopyEmailButton value={link} label={copy.label} copiedLabel={copy.copied} />}
          </span>
        </li>
      ))}
    </ul>
  );
}
