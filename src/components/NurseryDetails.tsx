import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type NurseryDetailsType = {
  className?: string;
  insideTheNurseryExperience?: string;
};

const NurseryDetails: FunctionComponent<NurseryDetailsType> = ({
  className = "",
  insideTheNurseryExperience,
}) => {
  return (
    <Box
      className={`self-stretch flex flex-col items-start gap-1 text-left text-[28px] text-[#026e78] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="flex items-start !pt-0 !pb-0 !pl-[3px] !pr-[3px]">
        <div className="w-[126px] relative inline-block whitespace-nowrap mq450:text-[22px]">
          17th April 2026
        </div>
      </Box>
      <Box className="self-stretch h-[186px] relative text-[52px] text-[#000]">
        <div className="absolute top-[0px] left-[0px] font-medium inline-block w-full h-full mq450:text-[31px] mq925:text-[42px]">
          {insideTheNurseryExperience}
        </div>
        <img
          className="absolute top-[161px] left-[181px] w-[100px] h-[14.7px] z-[1]"
          alt=""
          src="/Arrow-38.svg"
        />
      </Box>
    </Box>
  );
};

export default NurseryDetails;
