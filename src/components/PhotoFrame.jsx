import { useState } from 'react';
import { motion } from 'framer-motion';
import { ImagePlus } from 'lucide-react';
import { profile } from '../data/profile';
import { ease } from '../animations/variants';

export function PhotoFrame() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="chrome-ring">
      <motion.div
        className="relative aspect-[4/5] overflow-hidden rounded-[inherit] bg-gradient-to-br from-white via-ice to-silver"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.2, delay: 0.3, ease }}
      >
        {profile.photo && !failed ? (
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="800" height="1000" fetchPriority="high" onError={() => setFailed(true)} className="h-full w-full object-cover object-top" />
        ) : (
          <div role="img" aria-label="Placeholder for profile photograph" className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="rounded-full border-2 border-dashed border-steel/50 p-6 text-steel"><ImagePlus size={36} /></div>
            <p className="display text-base">Your photo goes here</p>
            <p className="max-w-56 text-sm text-slate-soft">Add <code>public/profile.jpg</code>, then set <code>photo</code> in <code>src/data/profile.js</code>.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
