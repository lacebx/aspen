import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type AboutStaffSectionType = {
  className?: string;
};

const AboutStaffSection: FunctionComponent<AboutStaffSectionType> = ({
  className = "",
}) => {
  return (
    <Box
      className={`self-stretch flex flex-col items-start gap-[51px] max-w-full text-left text-[33px] text-[#000] font-['Graphik_XCond_Trial'] mq925:gap-[25px] ${className}`}
    >
      <Box className="flex items-start !pt-0 !pb-0 !pl-px !pr-px">
        <Box className="h-[55px] flex-1 rounded-[7px] border-[#026e78] border-solid border-[1px] box-border flex items-start !pt-1.5 !pb-[5px] !pl-[23px] !pr-[23px]">
          <Box className="h-[55px] w-[97px] relative rounded-[7px] border-[#026e78] border-solid border-[1px] box-border hidden shrink-0" />
          <div className="w-[49px] relative inline-block z-[1] shrink-0 mq925:text-[26px] mq450:text-xl">
            Staff
          </div>
        </Box>
      </Box>
      <Box className="self-stretch flex flex-col items-start gap-[16.7px] max-w-full text-[40px]">
        <Box className="flex flex-wrap content-start items-start gap-[45.5px] self-stretch max-w-full mq925:gap-[23px]">
          <Box className="relative h-[495px] min-h-[280px] w-full min-w-[min(385px,100%)] max-w-full flex-1 overflow-hidden rounded bg-[#e8eeed] mq925:min-w-full">
            <img
              className="h-full w-full object-cover"
              alt="Peace Ruzage"
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=1000&fit=crop"
              loading="lazy"
            />
          </Box>
          <Box className="relative h-[495px] min-h-[280px] w-full min-w-[min(385px,100%)] max-w-full flex-1 overflow-hidden rounded bg-[#e8eeed] mq925:min-w-full">
            <img
              className="h-full w-full object-cover"
              alt="Olive Tuyishimire"
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&h=1000&fit=crop"
              loading="lazy"
            />
          </Box>
          <Box className="relative h-[495px] min-h-[280px] w-full min-w-[min(385px,100%)] max-w-full flex-1 overflow-hidden rounded bg-[#e8eeed] mq925:min-w-full">
            <img
              className="h-full w-full object-cover"
              alt="Finance team"
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=1000&fit=crop"
              loading="lazy"
            />
          </Box>
        </Box>
        <Box className="w-[1390px] flex items-end justify-between gap-5 max-w-full mq1350:flex-wrap mq1350:gap-5">
          <Box className="flex flex-col items-start">
            <Box className="h-[40.3px] flex items-start !pt-0 !pb-0 !pl-0 !pr-0 box-border">
              <div className="!mb-[-2.5px] w-[179px] relative font-semibold inline-block shrink-0 mq925:text-[32px] mq450:text-2xl">
                Peace Ruzage
              </div>
            </Box>
            <div className="h-8 relative text-[35px] text-[#026e78] inline-block shrink-0 z-[1] mq925:text-[28px] mq450:text-[21px]">
              President / Founder
            </div>
          </Box>
          <Box className="w-[273px] flex flex-col items-start">
            <Box className="h-[41.5px] flex items-start !pt-0 !pb-0 !pl-0 !pr-0 box-border">
              <div className="!mb-[-2.2px] w-[234px] relative font-semibold inline-block shrink-0 mq925:text-[32px] mq450:text-2xl">
                Olive Tuyishimire
              </div>
            </Box>
            <div className="self-stretch h-8 relative text-[35px] text-[#026e78] inline-block shrink-0 z-[1] mq925:text-[28px] mq450:text-[21px]">
              Head Teacher
            </div>
          </Box>
          <Box className="w-[273px] flex flex-col items-start">
            <Box className="h-[41.5px] flex items-start !pt-0 !pb-0 !pl-0 !pr-0 box-border">
              <div className="!mb-[-2.2px] w-[234px] relative font-semibold inline-block shrink-0 mq925:text-[32px] mq450:text-2xl">
                Olive Tuyishimire
              </div>
            </Box>
            <div className="self-stretch h-8 relative text-[35px] text-[#026e78] inline-block shrink-0 z-[1] mq925:text-[28px] mq450:text-[21px]">
              Head Of Finance
            </div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AboutStaffSection;
