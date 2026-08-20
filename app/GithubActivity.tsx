"use client";

import { useEffect, useState } from "react";
import { FaArrowUpRightFromSquare, FaCodeCommit } from "react-icons/fa6";

type GithubEvent = { type: string; repo: { name: string }; created_at: string };

const eventLabels: Record<string, string> = {
  PushEvent: "Pushed updates",
  CreateEvent: "Created a repository",
  PullRequestEvent: "Opened a pull request",
  IssuesEvent: "Updated an issue",
  WatchEvent: "Starred a repository",
};

export function GithubActivity() {
  const [events, setEvents] = useState<GithubEvent[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/users/Sixnumz/events/public?per_page=3", { signal: controller.signal })
      .then((response) => response.ok ? response.json() : [])
      .then((data: GithubEvent[]) => setEvents(Array.isArray(data) ? data.slice(0, 3) : []))
      .catch(() => undefined)
      .finally(() => setLoaded(true));
    return () => controller.abort();
  }, []);

  return <section className="github-activity shell reveal" aria-labelledby="github-activity-title"><div className="github-activity-head"><div><p className="eyebrow">// LIVE FROM GITHUB</p><h2 id="github-activity-title">ความเคลื่อนไหว<br /><i>ล่าสุด.</i></h2></div><a href="https://github.com/Sixnumz" target="_blank" rel="noreferrer">VIEW PROFILE <FaArrowUpRightFromSquare aria-hidden="true" /></a></div><div className="github-events">{!loaded && Array.from({ length: 3 }, (_, index) => <div className="github-event loading" key={index}><span /><p /><b /></div>)}{loaded && (events.length ? events.map((event) => <a className="github-event" href={`https://github.com/${event.repo.name}`} target="_blank" rel="noreferrer" key={`${event.type}-${event.repo.name}-${event.created_at}`}><FaCodeCommit aria-hidden="true" /><div><span>{eventLabels[event.type] ?? "Activity on GitHub"}</span><b>{event.repo.name}</b></div><time dateTime={event.created_at}>{new Intl.DateTimeFormat("th-TH", { day: "numeric", month: "short" }).format(new Date(event.created_at))}</time></a>) : <div className="github-empty"><FaCodeCommit aria-hidden="true" /><span>ยังไม่มี activity ล่าสุดให้แสดงในขณะนี้</span></div>)}</div></section>;
}
