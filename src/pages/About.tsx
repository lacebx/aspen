import { FunctionComponent } from "react";
import { Box } from "@mui/material";
import Header from "../components/Header";
import AboutHero from "../components/AboutHero";
import ValuesInner from "../components/ValuesInner";
import AboutValuesSplit from "../components/AboutValuesSplit";
import ProjectsInner from "../components/ProjectsInner";
import AboutStaffSection from "../components/AboutStaffSection";
import SocialLinks from "../components/SocialLinks";

const About: FunctionComponent = () => {
  return (
    <Box className="relative flex w-full flex-col items-end gap-[62px] overflow-x-hidden bg-[#f3f4f2] text-left text-xl leading-[normal] tracking-[normal] text-neutral-900 font-['Graphik_XCond_Trial'] mq925:gap-[15px] mq1350:gap-[31px]">
      <Box className="w-[0.8px] h-[636.8px] relative border-[#000] border-solid border-r-[0.8px] box-border hidden" />
      <Box className="w-[0.8px] h-[636.8px] relative border-[#000] border-solid border-r-[0.8px] box-border hidden" />
      <Box className="w-[0.8px] h-[636.8px] relative border-[#000] border-solid border-r-[0.8px] box-border hidden" />
      <Box className="w-[0.8px] h-[636.8px] relative border-[#000] border-solid border-r-[0.8px] box-border hidden" />
      <Header />
      <AboutHero />
      <Box className="flex items-start justify-end !pt-0 !pb-7 !pl-[133px] !pr-[133px] box-border max-w-full mq925:!pl-[33px] mq925:!pr-[33px] mq925:box-border mq1350:!pl-[66px] mq1350:!pr-[66px] mq1350:box-border">
        <Box className="flex flex-col items-end gap-[100px] max-w-full mq925:gap-[50px] mq450:gap-[25px]">
          <ValuesInner />
          <AboutValuesSplit />
        </Box>
      </Box>
      <Box className="self-stretch h-[823px] relative bg-[#026e78]" />
      <Box className="flex items-start justify-end !pt-0 !pb-[28.2px] !pl-[135px] !pr-[135px] box-border max-w-full mq925:!pl-[33px] mq925:!pr-[33px] mq925:box-border mq1350:!pl-[67px] mq1350:!pr-[67px] mq1350:box-border">
        <Box className="w-[1634px] flex flex-col items-start gap-[83px] max-w-full mq925:gap-[41px] mq450:gap-[21px]">
          <ProjectsInner />
          <AboutStaffSection />
        </Box>
      </Box>
      <SocialLinks />
      <div className="relative text-[22px] font-semibold hidden min-w-[115px] whitespace-nowrap mq450:text-lg">
        SEARCH HERE ...
      </div>
    </Box>
  );
};

export default About;
