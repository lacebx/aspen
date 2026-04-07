import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type FrameComponent1111111111111Type = {
  className?: string;
};

const FrameComponent1111111111111: FunctionComponent<
  FrameComponent1111111111111Type
> = ({ className = "" }) => {
  return (
    <Box
      className={`self-stretch flex items-start !pt-0 !pb-[55px] !pl-0 !pr-0 box-border max-w-full text-left text-[33px] text-[#fff] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="flex-1 bg-[#026e78] flex items-end !pt-[97px] !pb-[168px] !pl-[157px] !pr-[103px] box-border relative isolate gap-[186px] max-w-full">
        <Box className="h-[823px] w-[1927px] relative bg-[#026e78] hidden max-w-full z-[0] shrink-0" />
        <img
          className="h-[59px] w-[54px] absolute !!m-[0 important] top-[145px] left-[915px] object-cover z-[1] shrink-0"
          alt=""
          src="/Quote-Left@2x.png"
        />
        <Box className="flex flex-col items-start max-w-full shrink-0">
          <Box className="self-stretch flex flex-col items-start gap-[127px]">
            <Box className="flex items-start !pt-0 !pb-0 !pl-[7px] !pr-[7px]">
              <Box className="h-[55px] rounded-[7px] border-[#2da058] border-solid border-[1px] box-border flex items-start !pt-1.5 !pb-[5px] !pl-[35px] !pr-[31px] z-[1]">
                <Box className="h-[55px] w-[233px] relative rounded-[7px] border-[#2da058] border-solid border-[1px] box-border hidden shrink-0" />
                <div className="w-[165px] relative inline-block z-[2] shrink-0">
                  Voices of Impact
                </div>
              </Box>
            </Box>
            <img
              className="self-stretch flex-1 relative rounded-[3px] max-w-full overflow-hidden max-h-full object-cover z-[1]"
              alt=""
              src="/Quote-Background@2x.png"
            />
          </Box>
        </Box>
        <Box className="flex-1 flex flex-col items-start gap-[74px] min-w-[525px] max-w-full shrink-0 text-[54px]">
          <div className="self-stretch h-[260px] relative font-semibold inline-block z-[1]">
            What started as a small opportunity has completely changed my path.
            Today, I am building a future I never thought possible and my story
            is just one of many.
          </div>
          <Box className="w-[330px] flex items-start !pt-[27px] !pb-[27px] !pl-[78px] !pr-[78px] box-border relative isolate max-w-full text-[40px]">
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
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent1111111111111;
