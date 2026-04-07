import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type FrameComponent4Type = {
  className?: string;
};

const FrameComponent4: FunctionComponent<FrameComponent4Type> = ({
  className = "",
}) => {
  return (
    <Box
      className={`self-stretch flex items-start !pt-0 !pb-3.5 !pl-0 !pr-0 box-border max-w-full text-left text-[33px] text-[#fff] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="flex-1 bg-[#026e78] flex flex-col items-start !pt-[133px] !pb-[132px] !pl-[161px] !pr-[99px] box-border gap-[15px] max-w-full mq925:!pt-[86px] mq925:!pb-[86px] mq925:!pl-10 mq925:!pr-6 mq925:box-border mq1350:!pl-20 mq1350:!pr-[49px] mq1350:box-border mq450:!pt-14 mq450:!pb-14 mq450:box-border">
        <Box className="w-[1922px] h-[823px] relative bg-[#026e78] hidden max-w-full shrink-0" />
        <Box className="w-[819px] flex items-start !pt-0 !pb-0 !pl-[7px] !pr-[7px] box-border max-w-full shrink-0">
          <Box className="flex-1 flex items-start justify-between gap-5 max-w-full mq450:flex-wrap mq450:gap-5">
            <Box className="rounded-[7px] border-[#2da058] border-solid border-[1px] flex items-start !pt-1.5 !pb-[5px] !pl-[35px] !pr-[31px] z-[1]">
              <Box className="h-[55px] w-[233px] relative rounded-[7px] border-[#2da058] border-solid border-[1px] box-border hidden shrink-0" />
              <div className="w-[165px] relative inline-block whitespace-nowrap z-[2] shrink-0">
                Voices of Impact
              </div>
            </Box>
            <Box className="flex flex-col items-start !pt-12 !pb-0 !pl-0 !pr-0">
              <img
                className="w-[54px] h-[59px] relative object-cover z-[1]"
                alt=""
                src="/Quote-Left@2x.png"
              />
            </Box>
          </Box>
        </Box>
        <Box className="self-stretch flex items-start gap-[186px] max-w-full shrink-0 text-[54px] mq925:gap-[46px] mq1350:gap-[93px] mq450:gap-[23px] mq1850:flex-wrap">
          <Box className="flex flex-col items-start !pt-[60px] !pb-0 !pl-0 !pr-0 box-border max-w-full mq1350:min-w-full mq450:!pt-[39px] mq450:box-border mq1850:flex-1">
            <img
              className="self-stretch flex-1 relative rounded-[3px] max-w-full overflow-hidden max-h-full object-cover z-[1] mq1850:self-stretch mq1850:w-full"
              alt=""
              src="/Quote-Background@2x.png"
            />
          </Box>
          <Box className="flex-1 flex flex-col items-start gap-[74px] min-w-[525px] max-w-full mq925:gap-[37px] mq925:min-w-full mq450:gap-[18px]">
            <div className="self-stretch h-[260px] relative font-semibold inline-block z-[1] mq925:text-[43px] mq450:text-[32px]">
              What started as a small opportunity has completely changed my
              path. Today, I am building a future I never thought possible and
              my story is just one of many.
            </div>
            <Box className="w-[330px] flex items-start !pt-[27px] !pb-[27px] !pl-[78px] !pr-[78px] box-border relative isolate max-w-full text-[40px] mq450:!pl-5 mq450:!pr-5 mq450:box-border">
              <div className="w-[133px] relative font-medium inline-block whitespace-nowrap z-[2] shrink-0 mq925:text-[32px] mq450:text-2xl">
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
    </Box>
  );
};

export default FrameComponent4;
