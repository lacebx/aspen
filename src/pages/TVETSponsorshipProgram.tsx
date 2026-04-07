import { FunctionComponent } from "react";
import { Box } from "@mui/material";
import Header from "../components/Header";
import FrameComponent1 from "../components/FrameComponent1";
import FrameComponent2 from "../components/FrameComponent2";
import FrameComponent3 from "../components/FrameComponent3";
import FrameComponent4 from "../components/FrameComponent4";
import DonationAction from "../components/DonationAction";
import SocialLinks from "../components/SocialLinks";

const TVETSponsorshipProgram: FunctionComponent = () => {
  return (
    <Box className="w-full min-h-screen relative bg-[#f3f4f2] overflow-x-hidden flex flex-col items-start gap-14 text-left text-[22px] text-neutral-900 font-['Graphik_XCond_Trial'] mq925:gap-7">
      <Header />
      <Box className="relative w-full bg-gradient-to-br from-[#024e5a] via-[#026e78] to-[#0a8a9e]">
        <Box
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #34c759 0%, transparent 45%), radial-gradient(circle at 80% 60%, #ffffff22 0%, transparent 40%)",
          }}
        />
        <FrameComponent1 className="relative z-[1]" />
      </Box>
      <FrameComponent2 />
      <FrameComponent3 />
      <Box className="flex w-full max-w-full items-start !pb-[29px] !pl-[max(1rem,min(162px,6vw))] !pr-[max(1rem,2rem)] box-border text-[32px] text-[#026e78]">
        <Box className="flex max-w-full flex-col items-start gap-2">
          <Box className="flex w-full max-w-[571px] items-start justify-between gap-5 text-[#34c759] mq450:flex-wrap mq450:gap-5">
            <div className="relative inline-block font-medium mq925:text-[26px] mq450:text-[19px]">
              Founded
            </div>
            <div className="relative inline-block text-[35px] font-semibold text-[#026e78] mq925:text-[28px] mq450:text-[21px]">
              CHALLENGE
            </div>
          </Box>
          <Box className="flex w-full max-w-full flex-wrap content-start items-start gap-x-[min(285px,8vw)] gap-y-8 !pb-[41px] text-[40px] mq925:gap-[71px] mq1350:gap-[142px] mq450:gap-9">
            <Box className="flex w-[151px] min-w-[8rem] flex-col items-start gap-[57px]">
              <div className="relative inline-block font-semibold mq925:text-[32px] mq450:text-2xl">
                2015
              </div>
              <Box className="flex flex-col items-start gap-3 text-[32px] text-[#34c759]">
                <div className="relative font-medium whitespace-nowrap mq925:text-[26px] mq450:text-[19px]">
                  Program Focus
                </div>
                <div className="relative text-[40px] font-semibold text-[#026e78] mq925:text-[32px] mq450:text-2xl">
                  TVET
                </div>
              </Box>
            </Box>
            <Box className="min-w-0 flex-1 flex-col text-[25px] text-neutral-900 font-['Neue_Montreal'] mq1350:min-w-full">
              <div className="relative leading-7 mq450:text-xl">
                Many children who enroll in our nursery school come from
                underprivileged backgrounds where access to quality early
                childhood education is limited or nonexistent. In addition to
                educational gaps, these children often face challenges such as
                poor nutrition, lack of structured routines, and limited
                exposure to environments that encourage curiosity and learning.{" "}
                <br />
                <br />
                As a result, they may struggle with basic cognitive development,
                social interaction, communication skills, and emotional
                confidence at a critical stage in their growth. Without early
                intervention, these challenges can have long-term effects on
                their academic journey and overall well-being.
              </div>
            </Box>
          </Box>
          <Box className="flex w-full max-w-full items-start !pb-[21px] !pl-[min(436px,15vw)] !pr-[min(436px,15vw)] mq925:!pl-[109px] mq925:!pr-[109px] mq925:box-border mq1350:!pl-[218px] mq1350:!pr-[218px] mq1350:box-border">
            <div className="relative font-semibold text-[35px] text-[#026e78] mq925:text-[28px] mq450:text-[21px]">
              RESPONSE
            </div>
          </Box>
          <Box className="w-full max-w-[1632px] text-[25px] text-neutral-900 font-['Neue_Montreal']">
            <div className="relative leading-7 mq450:text-xl">
              {`At Aspire Rwanda, we address these challenges by providing a safe, inclusive, and nurturing environment designed to support holistic early childhood development. Our nursery school combines structured learning with play based activities that stimulate creativity, curiosity, and critical thinking. We ensure that children receive proper care, including daily meals and a stable routine, which are essential for both physical and mental development.`}
              <br />
              <br />
              {`Beyond academics, we focus on building social skills, emotional resilience, and self-confidence, helping children learn how to interact positively with others and express themselves. Our teachers provide individualized attention to support each child’s unique needs, ensuring no one is left behind. `}
            </div>
          </Box>
        </Box>
      </Box>
      <FrameComponent4 />
      <DonationAction />
      <SocialLinks />
    </Box>
  );
};

export default TVETSponsorshipProgram;
