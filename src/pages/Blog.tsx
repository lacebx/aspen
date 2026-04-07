import { FunctionComponent } from "react";
import { Box } from "@mui/material";
import Header from "../components/Header";
import UpdatesContainer from "../components/UpdatesContainer";
import BlogFooter from "../components/BlogFooter";

const Blog: FunctionComponent = () => {
  return (
    <Box className="relative flex w-full flex-col items-end gap-[108px] overflow-x-hidden bg-[#f3f4f2] text-left text-[22px] leading-[normal] tracking-[normal] text-neutral-900 font-['Graphik_XCond_Trial'] mq1350:gap-[54px] mq925:gap-[27px]">
      <Box
        className="pointer-events-none absolute left-0 right-0 top-[123px] h-[min(495px,55vh)] bg-gradient-to-r from-[#b8d4cf] via-[#dce8e4] to-[#eef3f1]"
        aria-hidden
      />
      <Header />
      <Box className="flex items-start justify-end !pt-0 !pb-0 !pl-[113px] !pr-[113px] box-border max-w-full mq1350:!pl-14 mq1350:!pr-14 mq1350:box-border mq925:!pl-7 mq925:!pr-7 mq925:box-border">
        <UpdatesContainer
          programRow="Program"
          programRow1="Dates"
          programRowAllPrograms="All programs"
          programRowAllPrograms1="Newest"
          programRowPadding1="0px 55px 11px 49px"
          programRowWidth1="49px"
          programRowAllProgramsWidth1="69px"
          nurseryDetailsInsideTheExperience="Inside the Nursery Experience: Nurturing Curiosity, Creativity, and Confidence in Young Learners."
          nurseryDetailsInsideTheExperience1="Supporting Early Childhood Development Through Daily Care, Learning, and Engaging Activities"
          postDetailsRectangle177="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&h=480&fit=crop"
          postDetailsRectangle1771="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700&h=480&fit=crop"
          postDetailsRectangle1772="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=700&h=480&fit=crop"
          postDetailsRectangle1773="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700&h=480&fit=crop"
          postDetailsEmpoweringYouth="Empowering Youth Through Skills Development, Mentorship, and Real-World Training Opportunities"
          postDetailsEmpoweringYouth1="Following the Journey of Our Sponsored Students as They Gain Practical Skills and Career Confidence"
          postDetailsEmpoweringYouth2="How Our TVET Sponsorship Program Is Equipping Youth with Skills for Employment and Self-Reliance"
          postDetailsEmpoweringYouth3="Tracking Growth and Achievement Across Our Technical and Vocational Skills Training Initiatives"
          postDetailsPadding1="0px 0px 7px"
          postDetailsPadding2="0px 0px 7px"
          postDetailsPadding3="unset"
          postDetailsArrowIconTop1="161px"
          postDetailsArrowIconTop2="161px"
          postDetailsArrowIconTop3="161px"
          postDetailsArrowIconLeft1="331px"
          postDetailsArrowIconLeft2="314px"
          postDetailsArrowIconLeft3="181px"
        />
      </Box>
      <BlogFooter />
      <div className="relative font-semibold hidden min-w-[115px] whitespace-nowrap z-[4] mq450:text-lg">
        SEARCH HERE ...
      </div>
    </Box>
  );
};

export default Blog;
