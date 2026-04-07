import { FunctionComponent } from "react";
import { Box, Typography } from "@mui/material";

export type FrameComponent111111111111111Type = {
  className?: string;
};

const FrameComponent111111111111111: FunctionComponent<
  FrameComponent111111111111111Type
> = ({ className = "" }) => {
  return (
    <Box
      className={`self-stretch h-[823px] relative bg-[#026e78] max-w-full text-left text-[29px] text-[#34c759] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="absolute top-[0px] left-[0px] bg-[#026e78] w-full h-full hidden shrink-0" />
      <Box className="absolute top-[60px] left-[173px] border-[#34c759] border-solid border-[4px] box-border w-[1354px] flex flex-col items-start !pt-[74px] !pb-[129px] !pl-[66px] !pr-[66px] gap-[62px] max-w-full z-[3] shrink-0">
        <Box className="flex items-start !pt-0 !pb-0 !pl-[13px] !pr-[13px] box-border max-w-full shrink-0">
          <Box className="flex flex-col items-start gap-10 max-w-full">
            <Typography
              className="w-[194px] relative inline-block whitespace-nowrap z-[1]"
              variant="inherit"
              variantMapping={{ inherit: "b" }}
              sx={{ fontWeight: "700" }}
            >{`MEET OUR FOUNDER `}</Typography>
            <div className="w-[683px] h-[231px] relative text-[64px] font-semibold text-[#fff] inline-block max-w-full z-[1]">
              From a Simple Patio to a Platform <br />
              of Possibilities: The Story of <br />
              Aspire Rwanda.
            </div>
          </Box>
        </Box>
        <Box className="w-[330px] flex items-start !pt-[27px] !pb-[27px] !pl-[78px] !pr-[78px] box-border relative isolate max-w-full shrink-0 text-[40px] text-[#fff]">
          <div className="w-[133px] relative font-medium inline-block whitespace-nowrap z-[2] shrink-0">
            Read More
          </div>
          <Box className="h-full w-full absolute !!m-[0 important] top-[0px] right-[0px] bottom-[0px] left-[0px] shrink-0">
            <img
              className="absolute h-full w-full top-[0px] right-[0px] bottom-[0px] left-[0px] max-w-full overflow-hidden max-h-full z-[1]"
              alt=""
              src="/Subtract.svg"
            />
            <img
              className="absolute top-[51px] left-[247px] w-[35px] h-[14.7px] z-[2]"
              alt=""
              src="/Arrow-35.svg"
            />
          </Box>
        </Box>
        <Box className="w-[1354px] h-[683px] relative border-[#34c759] border-solid border-[4px] box-border hidden max-w-full shrink-0" />
      </Box>
      <img
        className="absolute top-[145px] left-[1089px] w-[698px] h-[500px] object-cover z-[4] shrink-0"
        alt=""
        src="/Linked-In-Link@2x.png"
      />
    </Box>
  );
};

export default FrameComponent111111111111111;
