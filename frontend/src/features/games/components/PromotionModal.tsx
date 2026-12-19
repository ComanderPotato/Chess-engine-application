import "./PromotionModal.css";
import "./Square.css";
export interface ModalProps {
  side: "white" | "black";
  position: string;
  setPromotion: (promotion: string, willUpdate: boolean) => void;
}
export default function PromotionModal(props: ModalProps) {
  const { position, side, setPromotion } = props;
  return (
    <div className={`modal modal-${side} square-${position}`}>
      <i className="close-button icon-font-chess x"></i>
      <div
        className={`promotion-piece ${props.side}-queen`}
        onClick={() => setPromotion("q", true)}
      ></div>
      <div
        className={`promotion-piece ${props.side}-knight`}
        onClick={() => setPromotion("k", true)}
      ></div>
      <div
        className={`promotion-piece ${props.side}-rook`}
        onClick={() => setPromotion("r", true)}
      ></div>
      <div
        className={`promotion-piece ${props.side}-bishop`}
        onClick={() => setPromotion("b", true)}
      ></div>
    </div>
  );
}
