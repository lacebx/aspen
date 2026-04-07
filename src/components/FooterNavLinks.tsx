import { FunctionComponent, useCallback } from "react";
import { useNavigate } from "react-router-dom";

type FooterNavLinksProps = {
  className?: string;
};

const FooterNavLinks: FunctionComponent<FooterNavLinksProps> = ({
  className = "",
}) => {
  const navigate = useNavigate();

  const linkClass =
    "block w-fit cursor-pointer text-left text-base font-medium text-[#f8fafc] underline decoration-[#34c759] underline-offset-4 hover:text-white mq925:text-lg";

  const onHome = useCallback(() => navigate("/"), [navigate]);
  const onAbout = useCallback(() => navigate("/about"), [navigate]);
  const onWork = useCallback(
    () => navigate("/tvet-sponsorship-program"),
    [navigate],
  );
  const onBlog = useCallback(() => navigate("/blog"), [navigate]);

  return (
    <nav className={`flex flex-col gap-2 leading-[1.5] ${className}`}>
      <button type="button" className={linkClass} onClick={onHome}>
        HOME
      </button>
      <button type="button" className={linkClass} onClick={onAbout}>
        ABOUT
      </button>
      <button type="button" className={linkClass} onClick={onWork}>
        WORK
      </button>
      <button type="button" className={linkClass} onClick={onBlog}>
        BLOG
      </button>
      <span className="text-[#e2e8f0]">CONTACT</span>
    </nav>
  );
};

export default FooterNavLinks;
