import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type FrameComponent1Type = {
  className?: string;
};

const FrameComponent1: FunctionComponent<FrameComponent1Type> = ({
  className = "",
}) => {
  return (
    <Box
      className={`w-[1785px] flex items-start !pt-0 !pb-[226px] !pl-[161px] !pr-[161px] box-border max-w-full text-left text-[33px] text-[#fff] font-['Graphik_XCond_Trial'] mq925:!pl-10 mq925:!pr-10 mq925:!pb-[147px] mq925:box-border mq1350:!pl-20 mq1350:!pr-20 mq1350:box-border ${className}`}
    >
      <Box className="flex-1 flex flex-col items-start gap-[58px] max-w-full mq925:gap-[29px]">
        <Box className="self-stretch flex items-start gap-[483px] max-w-full mq925:gap-[121px] mq1350:gap-[241px] mq450:gap-[60px] mq1850:flex-wrap">
          <Box className="rounded-[7px] border-[#2da058] border-solid border-[1px] box-border flex items-start !pt-1.5 !pb-[5px] !pl-9 !pr-9 max-w-full z-[1]">
            <Box className="h-[55px] w-[343px] relative rounded-[7px] border-[#2da058] border-solid border-[1px] box-border hidden max-w-full shrink-0" />
            <div className="h-10 w-[269px] relative inline-block z-[2] shrink-0">
              TVET Sponsorship Program
            </div>
          </Box>
          <div className="h-[258px] w-[637px] relative text-7xl font-semibold inline-block shrink-0 [text-shadow:0px_4px_4px_rgba(0,_0,_0,_0.25)] max-w-full z-[1] mq925:text-[58px] mq450:text-[43px]">
            At Aspire Rwanda, our work is rooted in a deep belief in the
            potential of every child.
          </div>
        </Box>
        <Box className="flex items-start justify-end !pt-0 !pb-0 !pl-px !pr-px box-border max-w-full text-[32px] font-['Neue_Montreal']">
          <div className="w-[634px] relative inline-block shrink-0 [text-shadow:0px_4px_4px_rgba(0,_0,_0,_0.25)] max-w-full z-[1] mq925:text-[26px] mq450:text-[19px]">
            We are committed to creating a safe, nurturing, and stimulating
            environment where children from underprivileged backgrounds can
            learn.
          </div>
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent1;
