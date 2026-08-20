const particles = ["✦", "·", "✧", "·", "✦", "·", "✧", "·", "✦"];

export function AmbientParticles() {
  return <div className="ambient-particles" aria-hidden="true">
    {particles.map((particle, index) => <span key={index}>{particle}</span>)}
  </div>;
}
