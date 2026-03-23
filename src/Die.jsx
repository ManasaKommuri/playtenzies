export default function Die(props) {
  return (
    <button
      onClick={() => props.Hold(props.id)}
      className={props.isHeld ? "die-Held" : "die-NotHeld"}
    >
      {props.value}
    </button>
  );
}
