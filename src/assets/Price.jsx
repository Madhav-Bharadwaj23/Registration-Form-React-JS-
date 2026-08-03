import "./Card.css";

export default function Price(props) {
  return (
    <div className="sub">
      <span style={{ textDecoration: "line-through" }}>
        {props.oldp}
      </span>
      &nbsp;&nbsp;
      <span>{props.newp}</span>
    </div>
  );
}