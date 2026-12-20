import { motion, useReducedMotion } from 'framer-motion';
import { ease, stagger } from './variants';

// Word-by-word (default) or character-by-character reveal.
// The viewport trigger sits on the outer element, because the moving pieces start clipped.
export function AnimatedText({ text, as = 'p', by = 'word', className = '', pieceClassName = '', delay = 0 }) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }
  const words = text.split(' ');
  const piece = { hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.7, ease } } };

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={stagger(by === 'char' ? 0.03 : 0.045, delay)}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i}>
            <span className="inline-flex overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              {(by === 'char' ? Array.from(word) : [word]).map((part, j) => (
                <motion.span key={j} className={`inline-block ${pieceClassName}`} variants={piece}>
                  {part}
                </motion.span>
              ))}
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </Tag>
  );
}
