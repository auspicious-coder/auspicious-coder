import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Github, Linkedin } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { TiltSpotlightCard } from '../motion/MotionPrimitives';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

const VERIFIED_PHOTOS = new Set([
  '/assets/team/ceo-dheeraj.jpeg',
  '/assets/team/ai-developer-ishan.jpeg',
  '/assets/team/ui-ux-developer-hariom.jpeg',
  '/assets/team/fullstack-developer-saubhagya.jpeg',
  '/assets/team/java-developer-devansh.jpeg',
  '/assets/team/fullstack-developer-nayak.jpeg',
  '/assets/team/fullstack-developer-arup.jpeg',
]);

const AVATAR_GRADIENTS = [
  'from-blue-600 to-cyan-500',
  'from-violet-600 to-indigo-500',
  'from-indigo-600 to-cyan-500',
  'from-emerald-500 to-teal-600',
  'from-sky-500 to-blue-700',
];

const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const TeamCard = ({ member, compact = false }) => {
  const [expanded, setExpanded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const hasVerifiedPhoto = Boolean(member.image && VERIFIED_PHOTOS.has(member.image) && !imgFailed);
  const basePhoto = hasVerifiedPhoto ? member.image.replace(/\.(jpe?g|png)$/i, '') : null;
  const fallbackGradient = AVATAR_GRADIENTS[member.name.length % AVATAR_GRADIENTS.length];
  const hasSocials = member.social && Object.keys(member.social).length > 0;

  return (
    <TiltSpotlightCard
      maxTilt={5}
      spotlightColor="rgba(56, 189, 248, 0.16)"
      className="group h-full rounded-3xl p-[1px] bg-gradient-to-br from-slate-200 via-slate-200/70 to-slate-200 dark:from-white/15 dark:via-white/[0.05] dark:to-white/10 hover:from-blue-500/70 hover:via-violet-500/60 hover:to-cyan-400/70 transition-all duration-500"
    >
      <article className="relative z-20 h-full flex flex-col rounded-[calc(1.5rem-1px)] bg-white/95 dark:bg-[#080d1d]/95 backdrop-blur-xl overflow-hidden shadow-[0_10px_32px_rgba(15,23,42,0.06)] dark:shadow-none">
        {/* Portrait Area */}
        {!compact && (
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100 dark:bg-[#0d142b]">
            {hasVerifiedPhoto ? (
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${basePhoto}-sm.webp 360w, ${basePhoto}.webp 640w`}
                  sizes="(max-width: 640px) 320px, 380px"
                />
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </picture>
            ) : (
              <div
                className={`w-full h-full bg-gradient-to-br ${fallbackGradient} flex items-center justify-center`}
              >
                <span className="font-heading text-5xl font-bold text-white/95 tracking-tight">
                  {getInitials(member.name)}
                </span>
              </div>
            )}

            {/* Subtle bottom vignette for crisp overlay legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050814]/90 via-[#050814]/45 to-transparent pointer-events-none"
            />

            {/* Floating Social Bar on Image Bottom-Right */}
            {hasSocials && (
              <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2 z-10">
                {member.social.linkedin && (
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-xl bg-white/15 hover:bg-blue-600 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {member.social.github && (
                  <a
                    href={member.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on GitHub`}
                    className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-xl bg-white/15 hover:bg-slate-900 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 cursor-pointer"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {member.social.twitter && (
                  <a
                    href={member.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on X`}
                    className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-xl bg-white/15 hover:bg-slate-900 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 cursor-pointer"
                  >
                    <FaXTwitter className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            {/* Name & Role Overlay */}
            <div className="absolute bottom-3.5 left-4 right-28 z-10">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-tight">
                {member.name}
              </h3>
              <p className="text-xs font-mono text-cyan-300 mt-0.5 truncate">{member.role}</p>
            </div>
          </div>
        )}

        {/* Card Body */}
        <div className="p-5 sm:p-6 flex flex-col flex-grow">
          {compact && (
            <div className="flex items-center gap-3.5 mb-4">
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${fallbackGradient} flex items-center justify-center text-white font-heading font-bold text-lg shrink-0 shadow-md`}
              >
                {getInitials(member.name)}
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                  {member.name}
                </h3>
                <p className="text-xs font-mono text-blue-600 dark:text-cyan-300 truncate">
                  {member.role}
                </p>
              </div>
            </div>
          )}

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            {expanded || member.bio.length <= 105
              ? member.bio
              : `${member.bio.slice(0, 105)}...`}
          </p>

          {/* Skills Preview */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {(expanded ? member.skills : member.skills.slice(0, 3)).map((skill) => (
              <span
                key={skill}
                className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10"
              >
                {skill}
              </span>
            ))}
            {!expanded && member.skills.length > 3 && (
              <span className="text-[11px] font-mono font-medium px-2 py-1 rounded-lg bg-blue-500/10 dark:bg-cyan-400/10 text-blue-700 dark:text-cyan-300">
                +{member.skills.length - 3}
              </span>
            )}
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                {compact && hasSocials && (
                  <div className="flex items-center gap-2 pb-3">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-300 cursor-pointer"
                      >
                        <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>LinkedIn</span>
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-300 cursor-pointer"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Expand Toggle */}
          <div className="mt-auto pt-3 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-blue-600 dark:text-cyan-300 hover:underline cursor-pointer"
            >
              <span>{expanded ? 'Show Less' : 'Full Bio & Skills'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  expanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {compact && hasSocials && !expanded && (
              <div className="flex items-center gap-1.5">
                {member.social.linkedin && (
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-300 cursor-pointer"
                  >
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {member.social.github && (
                  <a
                    href={member.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on GitHub`}
                    className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-300 cursor-pointer"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </TiltSpotlightCard>
  );
};

export default TeamCard;
