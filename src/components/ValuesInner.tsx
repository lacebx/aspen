import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type ValuesInnerType = {
  className?: string;
};

const ValuesInner: FunctionComponent<ValuesInnerType> = ({
  className = "",
}) => {
  return (
    <Box
      className={`flex items-start justify-end !pt-0 !pb-0 !pl-0 !pr-px box-border max-w-full text-left text-[33px] text-[#000] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="w-[1633.8px] flex flex-col items-start gap-[60px] max-w-full mq925:gap-[30px]">
        <Box className="rounded-[7px] border-[#026e78] border-solid border-[1px] flex items-start !pt-1.5 !pb-[5px] !pl-[23px] !pr-[23px]">
          <Box className="h-[55px] w-52 relative rounded-[7px] border-[#026e78] border-solid border-[1px] box-border hidden shrink-0" />
          <div className="w-[158px] relative inline-block whitespace-nowrap z-[1] shrink-0">
            Our Core Values
          </div>
        </Box>
        <Box className="self-stretch flex items-end justify-between gap-5 max-w-full text-[40px] text-[#34c759] mq1825:flex-wrap mq1825:gap-5">
          <Box className="flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[13px] box-border max-w-full">
            <Box className="self-stretch bg-[#026e78] flex flex-col items-start !pt-[114px] !pb-[111px] !pl-[91px] !pr-5 box-border gap-[55px] max-w-full z-[1] mq925:gap-[27px] mq925:!pl-[45px] mq925:!pt-[74px] mq925:!pb-[72px] mq925:box-border mq450:!pl-5 mq450:box-border">
              <Box className="w-[811px] h-[640px] relative bg-[#026e78] hidden max-w-full shrink-0" />
              <div className="w-[217px] relative font-medium inline-block whitespace-nowrap z-[2] shrink-0 mq925:text-[32px] mq450:text-2xl">
                Igniting Potential
              </div>
              <div className="w-[631px] h-[312px] relative text-[65px] font-semibold text-[#fff] inline-block max-w-full z-[2] shrink-0 mq925:text-[52px] mq450:text-[39px]">
                Empowering children and youth with the skills, knowledge, and
                confidence to shape their own futures.
              </div>
            </Box>
          </Box>
          <Box className="w-[631px] flex flex-col items-start !pt-0 !pb-[111px] !pl-0 !pr-0 box-border max-w-full mq925:!pb-[72px] mq925:box-border">
            <Box className="self-stretch flex flex-col items-start gap-[55px] mq925:gap-[27px]">
              <div className="w-[187px] relative font-medium inline-block whitespace-nowrap mq925:text-[32px] mq450:text-2xl">
                Opening Doors
              </div>
              <div className="self-stretch h-[312px] relative text-[65px] font-semibold text-[#000] inline-block mq925:text-[52px] mq450:text-[39px]">
                Championing equity by ensuring every child and young person has
                access to education and opportunities.
              </div>
            </Box>
          </Box>
          <Box className="h-[636.8px] w-[0.8px] relative border-[#000] border-solid border-r-[0.8px] box-border mq1825:w-full mq1825:h-[0.8px]" />
        </Box>
      </Box>
    </Box>
  );
};

export default ValuesInner;
