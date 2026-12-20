import { Component, Suspense, lazy, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// Three.js is a separate chunk, fetched only when the robot is first rendered.
const RobotScene = lazy(() => import('./RobotScene'));

const Orb = () => <div className="orb" />;

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Orb /> : this.props.children; }
}

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2'));
  } catch {
    return false;
  }
};

export function Assistant({ className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [webgl] = useState(hasWebGL);
  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <div className="robot-halo" />
      {webgl ? (
        <Boundary>
          <Suspense fallback={<Orb />}>
            <RobotScene active={inView} still={Boolean(reduced)} />
          </Suspense>
        </Boundary>
      ) : (
        <Orb />
      )}
    </div>
  );
}
