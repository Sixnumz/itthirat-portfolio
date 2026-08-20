type LanguageToggleProps = { href?: string; label?: string };

export function LanguageToggle({ href = "/en", label = "EN" }: LanguageToggleProps) {
  return <a className="language-toggle" href={href} aria-label={label === "EN" ? "View English portfolio" : "ดูพอร์ตโฟลิโอภาษาไทย"} title={label === "EN" ? "English" : "ภาษาไทย"}><span>◎</span><b>{label}</b></a>;
}
