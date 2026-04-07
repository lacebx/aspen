import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type FrameComponent111111111Type = {
  className?: string;
};

const FrameComponent111111111: FunctionComponent<
  FrameComponent111111111Type
> = ({ className = "" }) => {
  return (
    <Box
      className={`box-border flex w-full items-start justify-center !px-[max(1rem,min(120px,6vw))] !pb-8 !pt-0 text-left text-[#000] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="flex w-full max-w-[1387px] flex-col items-start gap-10">
        <Box className="box-border flex w-full max-w-full items-start !px-[max(0.25rem,min(60px,4vw))] !pt-0 !pb-0">
          <Box className="flex max-w-full flex-col items-start gap-5">
            <div className="relative inline-block max-w-full text-[clamp(2.25rem,6vw,5.6rem)] font-medium leading-tight">
              Our Mission:
            </div>
            <Box className="flex items-start text-[clamp(1.1rem,2.2vw,2rem)] leading-snug font-['Neue_Montreal']">
              <div className="relative inline-block max-w-[1161px]">
                To create opportunities that enable children and youth from
                underserved communities to thrive, break cycles of poverty, and
                become agents of change in their communities.
              </div>
            </Box>
          </Box>
        </Box>
        <Box className="box-border grid w-full grid-cols-1 gap-6 bg-[#fff] !px-[max(1rem,min(69px,4vw))] !py-[max(1rem,min(64px,5vw))] text-[33px] md:grid-cols-3">
          <Box className="flex max-w-full flex-col items-start gap-5">
            <Box className="flex w-full max-w-full items-start justify-between gap-4">
              <div className="relative inline-block text-[clamp(1.25rem,2.2vw,2.06rem)] font-medium leading-snug">
                Youth Empowerment
              </div>
              <Box className="flex flex-col items-start !pt-2 !pb-0 !pl-0 !pr-0">
                <img
                  className="w-9 h-[14.7px] relative z-[1]"
                  alt=""
                  src="/Arrow-35.svg"
                />
              </Box>
            </Box>
            <div className="relative text-[22px] leading-snug font-['Neue_Montreal'] z-[1]">
              Supporting disadvantaged youth to gain practical skills for
              employment.
            </div>
          </Box>
          <Box className="flex max-w-full flex-col items-start gap-5">
            <Box className="flex w-full max-w-full items-start justify-between gap-4">
              <div className="relative inline-block text-[clamp(1.25rem,2.2vw,2.06rem)] font-medium leading-snug">
                Early Learning
              </div>
              <Box className="flex flex-col items-start !pt-2 !pb-0 !pl-0 !pr-0">
                <img
                  className="w-9 h-[14.7px] relative z-[1]"
                  alt=""
                  src="/Arrow-35.svg"
                />
              </Box>
            </Box>
            <div className="relative text-[22px] leading-snug font-['Neue_Montreal'] z-[1]">
              A nurturing environment where young children learn and build
              strong foundations.
            </div>
          </Box>
          <Box className="flex max-w-full flex-col items-start gap-5">
            <Box className="flex w-full max-w-full items-start justify-between gap-4">
              <div className="relative inline-block text-[clamp(1.25rem,2.2vw,2.06rem)] font-medium leading-snug">
                Community Growth
              </div>
              <Box className="flex flex-col items-start !pt-2 !pb-0 !pl-0 !pr-0">
                <img
                  className="w-9 h-[14.7px] relative z-[1]"
                  alt=""
                  src="/Arrow-35.svg"
                />
              </Box>
            </Box>
            <div className="relative text-[22px] leading-snug font-['Neue_Montreal'] z-[1]">
              Helping children and youth unlock their potential and build better
              futures.
            </div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent111111111;
