import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type AboutValuesSplitType = {
  className?: string;
};

const AboutValuesSplit: FunctionComponent<AboutValuesSplitType> = ({
  className = "",
}) => {
  return (
    <Box
      className={`flex items-start gap-[79.6px] max-w-full text-left text-[40px] text-[#34c759] font-['Graphik_XCond_Trial'] mq925:gap-10 mq450:gap-5 mq1825:flex-wrap ${className}`}
    >
      <Box className="h-[640px] flex flex-col items-start !pt-1 !pb-0 !pl-0 !pr-0 box-border">
        <Box className="w-[0.8px] flex-1 relative border-[#000] border-solid border-r-[0.8px] box-border" />
      </Box>
      <Box className="w-[631px] flex flex-col items-start !pt-[114px] !pb-0 !pl-0 !pr-0 box-border max-w-full mq925:!pt-[74px] mq925:box-border">
        <Box className="self-stretch flex flex-col items-start gap-[55px] mq925:gap-[27px]">
          <div className="w-[231px] relative font-medium inline-block whitespace-nowrap mq925:text-[32px] mq450:text-2xl">
            Growing Brilliance
          </div>
          <div className="self-stretch h-[312px] relative text-[65px] font-semibold text-[#000] inline-block mq925:text-[52px] mq450:text-[39px]">
            Fostering growth through personal, educational, and professional
            development at every stage of life.
          </div>
        </Box>
      </Box>
      <Box className="bg-[#026e78] flex flex-col items-start !pt-[114px] !pb-[111px] !pl-[113px] !pr-5 box-border gap-[55px] max-w-full z-[1] mq925:!pl-14 mq925:!pt-[74px] mq925:!pb-[72px] mq925:box-border mq450:gap-[27px] mq450:!pl-5 mq450:box-border">
        <Box className="w-[835px] h-[640px] relative bg-[#026e78] hidden max-w-full shrink-0" />
        <div className="w-[230px] relative font-medium inline-block whitespace-nowrap z-[2] shrink-0 mq925:text-[32px] mq450:text-2xl">
          Stronger Together
        </div>
        <div className="w-[631px] h-[312px] relative text-[65px] font-semibold text-[#fff] inline-block max-w-full z-[2] shrink-0 mq925:text-[52px] mq450:text-[39px]">
          Believing in collaboration to work with families, communities, and
          partners for lasting impact.
        </div>
      </Box>
    </Box>
  );
};

export default AboutValuesSplit;
