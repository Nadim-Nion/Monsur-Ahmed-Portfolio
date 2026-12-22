import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { TTimelineItemProps, TTimelineProps } from "../types/type";



const sectionIcons: Record<string, LucideIcon> = {
  Research: BookOpen,
  Experience: BriefcaseBusiness,
  Education: GraduationCap,
};

const TimelineItem = ({
  date,
  name,
  text,
  index,
}: TTimelineItemProps) => {
  const itemRef = useRef<HTMLElement>(null);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = itemRef.current;

    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={itemRef}
      className={`timeline-item ${
        isVisible ? "timeline-visible" : ""
      }`}
    >
      {/* Timeline vertical line */}
      <div className="timeline-track" aria-hidden="true">
        <div className="timeline-progress" />
      </div>

      {/* Timeline dot */}
      <div className="timeline-dot" aria-hidden="true">
        <div className="timeline-dot-inner" />
      </div>

      {/* Timeline content */}
      <div
        className="timeline-content"
        style={{
          transitionDelay: `${Math.min(index, 3) * 100}ms`,
        }}
      >
        <div className="label">{date}</div>

        <h3>{name}</h3>

        <p>{text}</p>
      </div>
    </article>
  );
};

export const AnimatedTimeline = ({
  title,
  entries,
}: TTimelineProps) => {
  const Icon = sectionIcons[title] ?? BookOpen;

  return (
    <section
      id={title}
      className="shell groupRow timeline-section"
      aria-labelledby={`${title}-heading`}
    >
      {/* Section heading */}
      <div className="timeline-heading">
        <div className="timeline-icon">
          <Icon size={26} strokeWidth={1.6} />
        </div>

        <h2 id={`${title}-heading`}>{title}</h2>
      </div>

      {/* Timeline entries */}
      <div className="timeline-container">
        {entries.map(([date, name, text], index) => (
          <TimelineItem
            key={`${date}-${name}`}
            date={date ?? ""}
            name={name ?? ""}
            text={text ?? ""}
            index={index}
          />
        ))}
      </div>
    </section>
  );
};