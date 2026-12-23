import "./Square.css";
import "./Piece.css";
export default function HoverSquare({ coords }: { coords: [number, number] }) {
  // const styles = coords
  //   ? { transform: `translate(${coords[0] * 100}%, ${coords[1] * 100}%)` }
  //   : { display: "none" };

  // return <div className="piece hover-square" style={styles}></div>;
  return <div className={`hover-square square-${coords[0]}${coords[1]}`}></div>;
}
