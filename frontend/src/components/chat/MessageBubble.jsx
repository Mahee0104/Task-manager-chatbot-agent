export default function MessageBubble({ msg }) {
  return (
    <div style={{ textAlign: msg.role === "user" ? "right" : "left" }}>
      <p>{msg.text}</p>
    </div>
  );
}