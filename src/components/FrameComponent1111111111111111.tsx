import { FunctionComponent } from "react";
import { Box } from "@mui/material";
import FrameComponent111111 from "./FrameComponent111111";
import BlogsBottom from "./BlogsBottom";

export type FrameComponent1111111111111111Type = {
  className?: string;
};

const FrameComponent1111111111111111: FunctionComponent<
  FrameComponent1111111111111111Type
> = ({ className = "" }) => {
  return (
    <Box
      className={`flex items-start justify-end !pt-0 !pb-[5px] !pl-[163px] !pr-[164px] box-border max-w-full text-left text-[33px] text-[#000] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="w-[1595px] flex flex-col items-start gap-[34px] max-w-full">
        <Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px">
          <Box className="self-stretch flex-1 rounded-[7px] border-[#026e78] border-solid border-[1px] flex items-start !pt-[5px] !pb-1.5 !pl-[9px] !pr-2">
            <Box className="h-[55px] w-[75px] relative rounded-[7px] border-[#026e78] border-solid border-[1px] box-border hidden shrink-0" />
            <div className="w-14 relative inline-block z-[1] shrink-0">
              Blogs
            </div>
          </Box>
        </Box>
        <Box className="box-border flex max-w-full items-start !pb-4 !pl-0 !pr-0 !pt-0">
          <h2 className="m-0 max-w-full text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-tight">
            Recent Blogs
          </h2>
        </Box>
        <Box className="w-[1337px] flex items-start !pt-0 !pb-7 !pl-0 !pr-0 box-border max-w-full">
          <Box className="flex-1 flex items-start justify-between gap-5 max-w-full">
            <Box className="flex flex-col items-start">
              <FrameComponent111111 jan="Jan" dayOfMonth="15th" />
            </Box>
            <FrameComponent111111
              frameBoxPadding="10px 35px 14px"
              frameBoxPadding1="0px 1px 11px"
              jan="Feb"
              dayOfMonth="28th"
              janWidth="89px"
              frameBoxPadding2="0px 1px"
            />
            <FrameComponent111111
              frameBoxPadding="10px 34px 14px"
              frameBoxPadding1="0px 2px 11px"
              jan="Mar"
              dayOfMonth="12th"
              janWidth="95px"
              frameBoxPadding2="0px 2px"
            />
          </Box>
        </Box>
        <Box className="flex max-w-full flex-wrap items-start justify-between gap-8 self-stretch text-[clamp(1.35rem,3vw,2.75rem)] font-medium leading-snug">
          <p className="m-0 max-w-[min(498px,100%)] flex-1 text-balance">
            Why Investing in Young People Is Key to Breaking the Cycle of
            Poverty
          </p>
          <p className="m-0 max-w-[min(348px,100%)] flex-1 text-balance">
            How Empowering Youth Transforms Communities
          </p>
          <p className="m-0 max-w-[min(437px,100%)] flex-1 text-balance">
            Stories from the Ground: Skills, Education, and Opportunity
          </p>
        </Box>
        <Box className="box-border flex max-w-full w-full items-start !py-4 !pl-1 !pr-1">
          <Box className="flex max-w-full flex-1 flex-col items-end gap-8">
            <Box className="flex w-full max-w-md items-center justify-between gap-4">
              <img className="h-[15px] w-[99px]" alt="" src="/Arrow-35.svg" />
              <img className="h-[15px] w-[99px]" alt="" src="/Arrow-35.svg" />
              <img className="h-[15px] w-[99px]" alt="" src="/Arrow-35.svg" />
            </Box>
            <Box className="flex w-full max-w-full items-start justify-center !py-2">
              <BlogsBottom moreBlogs="More Blogs" />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent1111111111111111;
