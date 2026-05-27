function TrailerModal({ videoKey, onClose }) {
  if (!videoKey) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.8)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div>
        <button onClick={onClose} style={{ marginBottom: "10px" }}>
          ❌ Close
        </button>

        <iframe
          width="800"
          height="450"
          src={`https://www.youtube.com/embed/${videoKey}`}
          title="Trailer"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default TrailerModal;