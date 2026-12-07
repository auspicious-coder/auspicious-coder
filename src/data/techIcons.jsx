import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiSpringboot,
  SiFastapi,
  SiPython,
  SiLaravel,
  SiPhp,
  SiNodedotjs,
  SiFlutter,
  SiDart,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiFirebase,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';

export const TECH_ICON_MAP = {
  'React': { Icon: SiReact, color: '#61DAFB' },
  'React.js': { Icon: SiReact, color: '#61DAFB' },
  'React Native': { Icon: SiReact, color: '#38BDF8' },
  'Next.js': { Icon: SiNextdotjs, color: '#94A3B8' },
  'TypeScript': { Icon: SiTypescript, color: '#3178C6' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
  'Java': { Icon: FaJava, color: '#F89820' },
  'Java Spring': { Icon: SiSpringboot, color: '#6DB33F' },
  'Java Spring Boot': { Icon: SiSpringboot, color: '#6DB33F' },
  'Python': { Icon: SiPython, color: '#3776AB' },
  'Python FastAPI': { Icon: SiFastapi, color: '#009688' },
  'FastAPI': { Icon: SiFastapi, color: '#009688' },
  'Laravel PHP': { Icon: SiLaravel, color: '#FF2D20' },
  'Laravel': { Icon: SiLaravel, color: '#FF2D20' },
  'PHP': { Icon: SiPhp, color: '#777BB4' },
  'Node.js': { Icon: SiNodedotjs, color: '#339933' },
  'Flutter': { Icon: SiFlutter, color: '#02569B' },
  'Dart': { Icon: SiDart, color: '#0175C2' },
  'PostgreSQL': { Icon: SiPostgresql, color: '#4169E1' },
  'MySQL': { Icon: SiMysql, color: '#4479A1' },
  'MongoDB': { Icon: SiMongodb, color: '#47A248' },
  'Firebase': { Icon: SiFirebase, color: '#FFCA28' },
};

export const getTechMeta = (name) => {
  return TECH_ICON_MAP[name] || { Icon: SiReact, color: '#3B82F6' };
};
