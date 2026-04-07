import { FunctionComponent, useCallback } from "react";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

export type FrameComponent11111111Type = {
  className?: string;
};

const FrameComponent11111111: FunctionComponent<FrameComponent11111111Type> = ({
  className = "",
}) => {
  const navigate = useNavigate();

  const onLearnMoreTextClick = useCallback(() => {
    navigate("/about");
  }, [navigate]);

  return (
    <Box
      className={`box-border flex w-full items-start justify-center !px-[max(1rem,min(163px,6vw))] !pb-14 !pt-0 text-left text-[33px] text-[#fff] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="flex w-full max-w-[1100px] flex-col items-start gap-8">
        <Box className="flex w-full max-w-full flex-col items-start gap-6">
          <Box className="box-border flex max-w-full items-start rounded-[7px] border-2 border-solid border-[#34c759] bg-[#026e78]/35 !px-3 !py-1.5 backdrop-blur-sm">
            <div className="relative inline-block max-w-full text-balance text-[clamp(1rem,1.8vw,2rem)] font-medium">
              The Youth Of Today Are The Leaders Of Tomorrow.
            </div>
          </Box>
          <div className="relative inline-block max-w-full text-balance text-[clamp(2rem,7vw,5.25rem)] font-medium leading-[1.08]">
            Building Skills, Confidence, and Futures for Rwanda's Youth.
          </div>
        </Box>
        <Box className="relative inline-flex items-center gap-3 rounded-sm bg-[#026e78] !px-7 !py-4 text-[clamp(1.1rem,2.3vw,2rem)] shadow-lg">
          <button
            type="button"
            className="cursor-pointer whitespace-nowrap font-medium"
            onClick={onLearnMoreTextClick}
          >
            Learn More
          </button>
          <img
            className="h-[16px] w-[28px] cursor-pointer"
            alt=""
            src="/Arrow-35.svg"
            onClick={onLearnMoreTextClick}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent11111111;
