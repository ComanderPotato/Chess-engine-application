export default function Square({ colour }: { colour: string }) {
  return <div className={`square--${colour}`}></div>;
}
