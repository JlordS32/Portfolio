type OutLinkProps = { href: string; label: string };

const OutLink = ({ href, label }: OutLinkProps) => (
   <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {label}
      <svg viewBox="0 0 12 12" aria-hidden="true">
         <path d="M2 10 10 2M3.5 2H10v6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
   </a>
);

export default OutLink;
