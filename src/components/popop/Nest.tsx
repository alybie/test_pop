
import type { Species } from "@/lib/popop-config";

export function Nest({
  species,
  className = "",
}: {
  species: Species;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 72"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="nest-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C69A6B" />
          <stop offset="100%" stopColor="#80583D" />
        </linearGradient>

        <linearGradient id="nest-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B9E9EA" />
          <stop offset="100%" stopColor="#668D9A" />
        </linearGradient>

        <linearGradient id="nest-crystal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E9D7FF" />
          <stop offset="100%" stopColor="#8D6DB6" />
        </linearGradient>

        <radialGradient id="nest-magic">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity=".9" />
          <stop offset="100%" stopColor="#A8E8E3" stopOpacity=".05" />
        </radialGradient>
      </defs>

      {/* Ombre douce sous le nid */}
      <ellipse cx="90" cy="61" rx="62" ry="7" fill="#604B61" opacity=".16" />

      {/* FÉLIN : brindilles, mousse et fleurs */}
      {species === "felin" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M29 34 Q45 56 90 55 Q135 56 151 34" fill="none" stroke="#79563D" strokeWidth="8" />
          <path d="M34 38 Q57 59 90 57 Q123 59 146 38" fill="none" stroke="url(#nest-wood)" strokeWidth="6" />
          <path d="M40 28 Q65 49 90 47 Q119 49 140 28" fill="none" stroke="#B98B5D" strokeWidth="5" />
          <path d="M34 44 Q59 30 78 46 M102 46 Q122 30 146 44" fill="none" stroke="#8C6847" strokeWidth="4" />
          <path d="M48 43 Q58 31 69 39 Q58 48 48 43 M111 40 Q122 30 133 40 Q122 49 111 40" fill="#78956B" />
          <path d="M52 39 Q61 34 68 39 M112 38 Q122 33 130 39" fill="none" stroke="#B4C58A" strokeWidth="2" />
          <g fill="#F2D5A5">
            <circle cx="43" cy="29" r="3" />
            <circle cx="39" cy="25" r="2" />
            <circle cx="47" cy="24" r="2" />
            <circle cx="137" cy="29" r="3" />
            <circle cx="133" cy="24" r="2" />
            <circle cx="141" cy="23" r="2" />
          </g>
          <g fill="#D98E91">
            <circle cx="43" cy="25" r="2" />
            <circle cx="137" cy="25" r="2" />
          </g>
          <path d="M74 58 Q90 63 106 58" fill="none" stroke="#D8B77E" strokeWidth="3" />
        </g>
      )}

      {/* ROBOT : berceau mécanique et lumière cyan */}
      {species === "robot" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M27 33 Q90 68 153 33 L143 53 Q90 70 37 53 Z" fill="#66838E" stroke="#526E7B" strokeWidth="3" />
          <path d="M34 35 Q90 59 146 35 L137 48 Q90 63 43 48 Z" fill="url(#nest-metal)" stroke="#A9DDE0" strokeWidth="2" />
          <path d="M43 40 Q90 61 137 40" fill="none" stroke="#E3FFFF" strokeWidth="3" />
          <path d="M50 52 L60 57 M130 52 L120 57" stroke="#577F8C" strokeWidth="4" />
          <path d="M63 61 H117" stroke="#64DDE3" strokeWidth="3" />
          <path d="M73 47 H107" stroke="#F0FFFF" strokeWidth="2" strokeDasharray="3 5" />
          <circle cx="43" cy="42" r="4" fill="#74E5E8" stroke="#E1FFFF" strokeWidth="1.5" />
          <circle cx="137" cy="42" r="4" fill="#74E5E8" stroke="#E1FFFF" strokeWidth="1.5" />
          <circle cx="90" cy="61" r="3" fill="#7AF4EC" />
        </g>
      )}

      {/* DRAGON : pierres, mousse et cristaux violets */}
      {species === "dragon" && (
        <g strokeLinejoin="round">
          <path d="M25 42 L36 29 L53 36 L65 25 L82 36 L98 25 L114 36 L132 29 L155 43 L143 55 Q90 70 37 55 Z" fill="#796987" stroke="#554761" strokeWidth="3" />
          <path d="M37 44 L52 35 L66 44 L55 55 L40 53 Z" fill="#A18BB3" stroke="#675578" strokeWidth="2" />
          <path d="M115 44 L130 34 L144 44 L137 55 L120 55 Z" fill="#9580A9" stroke="#675578" strokeWidth="2" />
          <path d="M51 52 Q90 65 129 52" fill="none" stroke="#C1A9D8" strokeWidth="4" />
          <path d="M42 35 L49 25 L56 37 Z" fill="url(#nest-crystal)" stroke="#80649F" strokeWidth="2" />
          <path d="M124 36 L134 20 L143 39 Z" fill="url(#nest-crystal)" stroke="#80649F" strokeWidth="2" />
          <path d="M65 36 L72 29 L77 39" fill="none" stroke="#D8C6ED" strokeWidth="2" />
          <path d="M104 39 L111 29 L117 37" fill="none" stroke="#D8C6ED" strokeWidth="2" />
          <g fill="#8BA77C">
            <path d="M57 48 Q61 37 70 44 Q67 52 57 48" />
            <path d="M108 47 Q116 36 122 45 Q117 52 108 47" />
          </g>
          <circle cx="90" cy="59" r="3" fill="#E4C8FF" />
        </g>
      )}

      {/* FANTÔME : cocon de brume et lumières magiques */}
      {species === "fantome" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="90" cy="48" rx="65" ry="17" fill="url(#nest-magic)" />
          <path d="M28 42 Q42 25 59 38 Q72 24 90 35 Q108 24 121 38 Q139 25 152 42 Q137 62 90 61 Q43 62 28 42Z" fill="#D9F6F1" stroke="#A2DCD7" strokeWidth="3" />
          <path d="M38 43 Q57 56 76 43 Q91 55 108 43 Q126 55 143 43" fill="none" stroke="#A0DCD8" strokeWidth="5" />
          <path d="M52 50 Q90 65 128 50" fill="none" stroke="#C1ECE6" strokeWidth="3" />
          <path d="M48 32 Q39 21 49 13 M131 32 Q141 21 131 13" fill="none" stroke="#B4E9E3" strokeWidth="3" />
          <circle cx="47" cy="13" r="4" fill="#F5FFFF" />
          <circle cx="132" cy="13" r="3" fill="#E5FFFF" />
          <circle cx="31" cy="34" r="2.5" fill="#FFFFFF" />
          <circle cx="150" cy="34" r="2.5" fill="#FFFFFF" />
          <circle cx="90" cy="59" r="3" fill="#FFFFFF" />
        </g>
      )}
    </svg>
  );
}
