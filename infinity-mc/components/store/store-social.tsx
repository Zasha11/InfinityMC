import { Music2 } from "lucide-react";

function FacebookIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

interface StoreSocialProps {
  facebookUrl?: string;
  tiktokUrl?: string;
}

export function StoreSocial({ facebookUrl, tiktokUrl }: StoreSocialProps) {
  const profiles = [
    {
      name: "Facebook",
      href: facebookUrl,
      icon: FacebookIcon,
    },
    {
      name: "TikTok",
      href: tiktokUrl,
      icon: Music2,
    },
  ];

  return (
    <nav
      id="social"
      aria-labelledby="store-social-heading"
      className="lg:justify-self-center"
    >
      <h2 id="store-social-heading" className="mb-3 text-sm font-semibold text-[#fff6eb]">
        Follow InfinityMall
      </h2>
      <ul className="flex flex-wrap gap-3">
        {profiles.map(({ name, href, icon: Icon }) => (
          <li key={name}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-[5px] border border-white/20 px-3 py-2 text-sm text-[#f9f2e8] no-underline transition-colors hover:border-gold-light hover:bg-white/10 motion-reduce:transition-none"
              >
                <Icon size={18} aria-hidden="true" />
                {name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center gap-2 rounded-[5px] border border-white/20 px-3 py-2 text-sm text-[#f9f2e8]">
                <Icon size={18} aria-hidden="true" />
                {name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
