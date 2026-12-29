import { useEffect, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
}

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const isExternalLink = Boolean(props.link && !props.link.startsWith("/"));

  useEffect(() => {
    return () => {
      if (videoUrl.startsWith("blob:")) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoUrl]);

  const handleMouseEnter = async () => {
    if (!props.video) return;
    setIsVideo(true);
    try {
      const response = await fetch(props.video);
      if (!response.ok) return;
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setVideoUrl(blobUrl);
    } catch {
      setIsVideo(false);
    }
  };

  const handleMouseLeave = () => {
    setIsVideo(false);
  };

  const media = (
    <>
      <img src={props.image} alt={props.alt} loading="lazy" decoding="async" />
      {isVideo && videoUrl && <video src={videoUrl} autoPlay muted playsInline loop></video>}
    </>
  );

  return (
    <div className="work-image">
      {props.link ? (
        isExternalLink ? (
          <a
            className="work-image-in"
            href={props.link}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="disable"
          >
            <div className="work-link">
              <MdArrowOutward />
            </div>
            {media}
          </a>
        ) : (
          <Link
            className="work-image-in"
            to={props.link}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            data-cursor="disable"
          >
            <div className="work-link">
              <MdArrowOutward />
            </div>
            {media}
          </Link>
        )
      ) : (
        <div
          className="work-image-in"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          data-cursor="disable"
        >
          {media}
        </div>
      )}
    </div>
  );
};

export default WorkImage;
