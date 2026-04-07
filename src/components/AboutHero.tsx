import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type AboutHeroType = {
  className?: string;
};

const AboutHero: FunctionComponent<AboutHeroType> = ({ className = "" }) => {
  return (
    <Box
      className={`flex items-start justify-end !pt-0 !pb-[63px] !pl-[135px] !pr-[135px] box-border max-w-full text-left text-[65px] text-[#000] font-['Graphik_XCond_Trial'] mq925:!pl-[33px] mq925:!pr-[33px] mq925:!pb-[41px] mq925:box-border mq1350:!pl-[67px] mq1350:!pr-[67px] mq1350:box-border ${className}`}
    >
      <Box className="flex w-full max-w-[1633px] flex-wrap items-end gap-[169px] mq925:gap-[42px] mq1350:gap-[84px] mq450:gap-[21px]">
        <Box className="flex min-w-0 flex-1 flex-col items-start justify-end !pb-[21px] !pl-0 !pr-0 box-border max-w-full mq925:min-w-full">
          <Box className="flex w-full max-w-full flex-col items-start gap-[21px]">
            <div className="relative max-w-full text-balance font-semibold text-neutral-900 mq925:text-[52px] mq450:text-[39px]">
              Opening Doors Through Education For The Children And The Youth:
              Through early childhood learning and vocational training
              opportunities.
            </div>
            <Box className="flex w-full max-w-[725px] items-start !pt-0 !pb-0 !pl-[3px] !pr-[3px] box-border text-[26px] text-neutral-800 font-['Neue_Montreal']">
              <div className="relative inline-block max-w-full whitespace-pre-wrap mq450:text-[21px]">
                Aspire Rwanda opens pathways for underprivileged children and
                youth through two core programs: a nursery that nurtures early
                learning and care, and a TVET sponsorship program that equips
                youth with practical skills for future employment opportunities.
              </div>
            </Box>
          </Box>
        </Box>
        <Box className="relative min-h-[min(580px,50vh)] w-full min-w-0 max-w-[632px] flex-1 mq1350:max-w-full">
          <Box className="absolute left-[min(158px,10%)] top-0 border-[#34c759] border-solid border-2 box-border w-[min(546px,90%)] h-[min(562px,55vh)]" />
          <img
            className="relative z-[1] mt-8 w-full max-w-[632px] rounded object-cover shadow-lg"
            alt="Aspire Rwanda programs"
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=900&fit=crop"
            loading="lazy"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default AboutHero;
