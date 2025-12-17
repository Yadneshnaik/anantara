import bgVideo from "../assets/background.mp4";

export default function VideoBackground() {
  return (
    <video autoPlay muted loop className="video-bg">
      <source src={bgVideo} type="video/mp4" />
    </video>
  );
}
