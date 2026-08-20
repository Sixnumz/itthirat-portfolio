"use client";

import { useState } from "react";
import { FaDiscord, FaGithub } from "react-icons/fa";
import { useToast } from "./ToastProvider";

const username = "sixnumzalwaystxywithyou";

export function DiscordContact() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const copyUsername = async () => {
    try {
      await navigator.clipboard.writeText(username);
      setCopied(true);
      showToast("คัดลอก Discord Username แล้ว");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be blocked by a browser policy; the username remains visible.
      showToast("ไม่สามารถคัดลอกได้ กรุณาลองอีกครั้ง", "error");
    }
  };

  return <div className="discord-contact">
    <div className="contact-channel">
      <a className="email" href="https://discord.com/app" target="_blank" rel="noreferrer" aria-label={`เปิด Discord ของ ${username}`}><FaDiscord aria-hidden="true" /><span className="discord-name">Discord: {username}</span><span className="discord-arrow">↗</span></a>
      <button type="button" onClick={copyUsername} className={copied ? "copied" : ""}>{copied ? "✓ คัดลอกแล้ว" : "คัดลอก Username"}</button>
    </div>
    <a className="github-contact" href="https://github.com/Sixnumz" target="_blank" rel="noreferrer" aria-label="เปิด GitHub ของ Sixnumz"><FaGithub aria-hidden="true" /><span>GitHub: Sixnumz</span><span className="github-arrow">↗</span></a>
  </div>;
}
