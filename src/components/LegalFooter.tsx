const links = [
  { label: 'Impressum', href: 'https://legal.tehwolf.de/impressum' },
  { label: 'Datenschutz', href: 'https://legal.tehwolf.de/datenschutz' },
];

export function LegalFooter({ className = '' }: { className?: string }) {
  return (
    <footer className={`flex justify-center gap-2 ${className}`}>
      {links.map(({ label, href }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center h-8 px-3 rounded text-xs font-mono text-gray-400 hover:text-blue-300 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-400"
        >
          {label}
        </a>
      ))}
    </footer>
  );
}
