import { GraduationCap, MapPin } from "lucide-react";

export const HeroPortrait = () => {
  return (
    <div className="hero-portrait">
      {/* Decorative background */}
      <div className="portrait-background" aria-hidden="true" />

      {/* Decorative borders */}
      <div className="portrait-ring" aria-hidden="true" />

      {/* Profile image */}
      <div className="portrait-frame">
        <img
          src={`${import.meta.env.BASE_URL}Monsur_Ahmed_DP.jpg`}
          alt="Monsur Ahmed"
          className="h-full w-full object-cover object-top"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Floating academic badge */}
      {/* <div className="portrait-badge portrait-badge-top">
        <GraduationCap size={22} strokeWidth={1.7} />

        <div>
          <strong>Lecturer</strong>
          <small>Geography & Environment</small>
        </div>
      </div> */}

      {/* Floating location badge */}
      {/* <div className="portrait-badge portrait-badge-bottom">
        <MapPin size={20} strokeWidth={1.7} />

        <div>
          <strong>Chandpur</strong>
          <small>Bangladesh</small>
        </div>
      </div> */}
    </div>
  );
};