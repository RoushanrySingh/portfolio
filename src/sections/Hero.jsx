import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { ease, fadeUp, stagger } from '../animations/variants';
import { AnimatedText } from '../animations/AnimatedText';
import { useLive } from '../hooks/useLive';
import { LinkButton } from '../components/LinkButton';
import { PhotoFrame } from '../components/PhotoFrame';
import { Assistant } from '../components/Assistant';
import { Logo } from '../components/Logo';
import { ParticleField } from '../components/ParticleField';

function Headline() {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % profile.headlines.length), 3600);
    return () => clearInterval(t);
  }, [reduced]);
  return (
    <p className="display mt-6 min-h-[2.8em] text-xl leading-snug text-steel sm:min-h-[1.5em] sm:text-2xl">
      <span className="sr-only">{profile.headlines.join(' ')}</span>
      <AnimatePresence mode="wait">
        <motion.span key={i} aria-hidden="true" className="block" initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }} transition={{ duration: 0.45, ease }}>
          {profile.headlines[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}

const floating = [
  { id: 'python', className: '-left-4 top-10' },
  { id: 'tensorflow', className: '-right-3 top-1/3' },
  { id: 'react', className: 'right-8 -bottom-5' },
];

export function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useLive(ref, '0px');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 70]);
  const sphereY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -120]);
  const [first, ...rest] = profile.name.toUpperCase().split(' ');

  return (
    <section id="home" ref={ref} aria-label="Introduction" className="relative flex min-h-svh items-center pb-24 pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="streak" />
        <motion.div style={{ y: sphereY }} className="absolute inset-0">
          <span className="sphere float" style={{ width: 120, height: 120, left: '44%', top: '14%' }} />
          <span className="sphere float" style={{ width: 64, height: 64, left: '6%', top: '64%', animationDelay: '-3s' }} />
          <span className="sphere float" style={{ width: 90, height: 90, right: '4%', top: '70%', animationDelay: '-5s' }} />
        </motion.div>
      </div>
      <ParticleField />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <motion.div initial="hidden" animate="show" variants={stagger(0.12, 0.1)}>
          <h1 className="display text-[clamp(2.4rem,8.4vw,5.4rem)] leading-[1.05]">
            <AnimatedText as="span" by="char" text={first} className="block" pieceClassName="chrome-text" />
            <AnimatedText as="span" by="char" text={rest.join(' ')} className="block" pieceClassName="chrome-text" delay={0.35} />
          </h1>
          <motion.div variants={fadeUp}><Headline /></motion.div>
          <motion.p variants={fadeUp} className="mt-5 max-w-xl text-lg leading-relaxed text-slate-soft">{profile.intro}</motion.p>
          <motion.ul variants={fadeUp} className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
            {profile.roles.map((r) => <li key={r} className="chip">{r}</li>)}
          </motion.ul>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Explore my work <ArrowUpRight size={18} className="btn-arrow" /></a>
            <LinkButton href={profile.resumeUrl} download missing="Resume not added yet"><Download size={18} /> Download resume</LinkButton>
            <a href="#contact" className="btn"><Mail size={18} /> Contact me</a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: photoY }} className="relative mx-auto w-full max-w-[22rem]">
          <PhotoFrame />
          {floating.map(({ id, className }, i) => (
            <span key={id} aria-hidden="true" className={`float glass absolute grid size-14 place-items-center rounded-2xl ${className}`} style={{ animationDelay: `${i * -2}s` }}>
              <Logo id={id} size={26} />
            </span>
          ))}
          <Assistant className="absolute -bottom-16 -left-10 size-44 sm:-left-24 sm:size-52" />
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll to the About section" className="scroll-cue">
        <span className="mouse"><span className="wheel" /></span>
      </a>
    </section>
  );
}
