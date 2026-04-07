import { FunctionComponent, useState, type CSSProperties } from "react";
import { Typography, Box } from "@mui/material";
import ProgramRow from "./ProgramRow";
import NurseryDetails from "./NurseryDetails";
import PostDetails from "./PostDetails";

export type UpdatesContainerType = {
  className?: string;
  programRow?: string;
  programRow1?: string;
  programRowAllPrograms?: string;
  programRowAllPrograms1?: string;
  programRowPadding?: CSSProperties["padding"];
  programRowPadding1?: CSSProperties["padding"];
  programRowWidth?: CSSProperties["width"];
  programRowWidth1?: CSSProperties["width"];
  programRowAllProgramsWidth?: CSSProperties["width"];
  programRowAllProgramsWidth1?: CSSProperties["width"];
  nurseryDetailsInsideTheExperience?: string;
  nurseryDetailsInsideTheExperience1?: string;
  postDetailsRectangle177?: string;
  postDetailsRectangle1771?: string;
  postDetailsRectangle1772?: string;
  postDetailsRectangle1773?: string;
  postDetailsEmpoweringYouth?: string;
  postDetailsEmpoweringYouth1?: string;
  postDetailsEmpoweringYouth2?: string;
  postDetailsEmpoweringYouth3?: string;
  postDetailsPadding?: CSSProperties["padding"];
  postDetailsPadding1?: CSSProperties["padding"];
  postDetailsPadding2?: CSSProperties["padding"];
  postDetailsPadding3?: CSSProperties["padding"];
  postDetailsArrowIconTop?: CSSProperties["top"];
  postDetailsArrowIconTop1?: CSSProperties["top"];
  postDetailsArrowIconTop2?: CSSProperties["top"];
  postDetailsArrowIconTop3?: CSSProperties["top"];
  postDetailsArrowIconLeft?: CSSProperties["left"];
  postDetailsArrowIconLeft1?: CSSProperties["left"];
  postDetailsArrowIconLeft2?: CSSProperties["left"];
  postDetailsArrowIconLeft3?: CSSProperties["left"];
};

const UpdatesContainer: FunctionComponent<UpdatesContainerType> = ({
  className = "",
  programRow,
  programRow1,
  programRowAllPrograms,
  programRowAllPrograms1,
  programRowPadding,
  programRowPadding1,
  programRowWidth,
  programRowWidth1,
  programRowAllProgramsWidth,
  programRowAllProgramsWidth1,
  nurseryDetailsInsideTheExperience,
  nurseryDetailsInsideTheExperience1,
  postDetailsRectangle177,
  postDetailsRectangle1771,
  postDetailsRectangle1772,
  postDetailsRectangle1773,
  postDetailsEmpoweringYouth,
  postDetailsEmpoweringYouth1,
  postDetailsEmpoweringYouth2,
  postDetailsEmpoweringYouth3,
  postDetailsPadding,
  postDetailsPadding1,
  postDetailsPadding2,
  postDetailsPadding3,
  postDetailsArrowIconTop,
  postDetailsArrowIconTop1,
  postDetailsArrowIconTop2,
  postDetailsArrowIconTop3,
  postDetailsArrowIconLeft,
  postDetailsArrowIconLeft1,
  postDetailsArrowIconLeft2,
  postDetailsArrowIconLeft3,
}) => {
  const [postDetailsItems] = useState([
    {
      postDetailsPadding: undefined,
      rectangle177: postDetailsRectangle177,
      empoweringYouthThroughSkills:
        "Empowering Youth Through Skills Development, Mentorship, and Real-World Training Opportunities",
      arrowIconTop: "156px" as const,
      arrowIconLeft: "381px" as const,
    },
    {
      postDetailsPadding: "0px 0px 7px" as const,
      rectangle177: postDetailsRectangle1771,
      empoweringYouthThroughSkills:
        "Following the Journey of Our Sponsored Students as They Gain Practical Skills and Career Confidence",
      arrowIconTop: "161px" as const,
      arrowIconLeft: "331px" as const,
    },
    {
      postDetailsPadding: "0px 0px 7px" as const,
      rectangle177: postDetailsRectangle1772,
      empoweringYouthThroughSkills:
        "How Our TVET Sponsorship Program Is Equipping Youth with Skills for Employment and Self-Reliance",
      arrowIconTop: "161px" as const,
      arrowIconLeft: "314px" as const,
    },
    {
      postDetailsPadding: undefined,
      rectangle177: postDetailsRectangle1773,
      empoweringYouthThroughSkills:
        "Tracking Growth and Achievement Across Our Technical and Vocational Skills Training Initiatives",
      arrowIconTop: "161px" as const,
      arrowIconLeft: "181px" as const,
    },
  ]);
  return (
    <Box
      className={`w-[1648px] flex flex-col items-start gap-[49px] max-w-full text-left text-[103px] text-[#000] font-['Graphik_XCond_Trial'] mq925:gap-6 ${className}`}
    >
      <Box className="w-[1135px] flex items-start !pt-0 !pb-[53px] !pl-0 !pr-0 box-border max-w-full text-[#fff]">
        <Typography
          className="flex-1 relative inline-block max-w-full z-[1] mq450:text-[31px] mq925:text-[51px]"
          variant="inherit"
          variantMapping={{ inherit: "b" }}
          sx={{ fontWeight: "700" }}
        >
          LATEST UPDATES
        </Typography>
      </Box>
      <Box className="self-stretch flex items-start flex-wrap content-start gap-[25px] max-w-full text-[22px]">
        <Box className="flex flex-col items-start max-w-full">
          <Box className="w-[416px] bg-[#fff] flex flex-col items-start !pt-0 !pb-[65.9px] !pl-0 !pr-0 box-border gap-11 max-w-full z-[1] mq450:gap-[22px] mq925:!pb-[43px] mq925:box-border">
            <Box className="self-stretch h-[618px] relative bg-[#fff] hidden shrink-0" />
            <Box className="self-stretch bg-[#026e78] flex items-start !pt-6 !pb-6 !pl-[26px] !pr-[26px] box-border max-w-full z-[2] shrink-0">
              <Box className="h-[111px] w-[416px] relative bg-[#026e78] hidden max-w-full shrink-0" />
              <Box className="flex-1 bg-[#fff] flex items-start justify-between !pt-[15px] !pb-3.5 !pl-7 !pr-[29px] box-border gap-5 max-w-full z-[3] shrink-0 mq450:flex-wrap mq450:gap-5">
                <Box className="h-[63px] w-[364px] relative bg-[#fff] hidden max-w-full shrink-0" />
                <Box className="flex flex-col items-start !pt-1 !pb-0 !pl-0 !pr-0 shrink-0">
                  <div className="w-[115px] relative font-semibold inline-block whitespace-nowrap z-[4] mq450:text-lg">
                    SEARCH HERE ...
                  </div>
                </Box>
                <svg
                  className="relative z-[4] h-[34px] w-[34px] shrink-0 text-[#026e78]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 105.91 15.09 6.471 6.471 0 009.5 15h.79l4.09 4.09L20 18.49 15.5 14zM9.5 14A4.5 4.5 0 1114 9.5 4.5 4.5 0 019.5 14z" />
                </svg>
              </Box>
            </Box>
            <ProgramRow
              programRowPadding={programRowPadding}
              program={programRow}
              programWidth={programRowWidth}
              allPrograms={programRowAllPrograms}
              allProgramsWidth={programRowAllProgramsWidth}
            />
            <ProgramRow
              programRowPadding={programRowPadding1}
              program={programRow1}
              programWidth={programRowWidth1}
              allPrograms={programRowAllPrograms1}
              allProgramsWidth={programRowAllProgramsWidth1}
            />
            <Box className="flex items-start !pt-0 !pb-0 !pl-[54px] !pr-[54px] shrink-0 text-3xl text-[#fff] mq450:!pl-5 mq450:!pr-5 mq450:box-border">
              <Box className="w-[204px] flex items-start !pt-[16.1px] !pb-[22px] !pl-12 !pr-12 box-border relative isolate">
                <div className="relative font-medium z-[3] shrink-0 mq450:text-lg mq925:text-2xl">
                  Submit
                </div>
                <Box className="h-full w-full absolute !!m-[0 important] top-[0px] right-[0px] bottom-[0px] left-[0px] shrink-0">
                  <img
                    className="absolute h-full w-full top-[0px] right-[0px] bottom-[0px] left-[0px] max-w-full overflow-hidden max-h-full z-[2]"
                    alt=""
                    src="/Subtract5.svg"
                  />
                  <img
                    className="absolute top-[35.1px] left-[153px] w-[21px] h-[14.7px] z-[3]"
                    alt=""
                    src="/Arrow-38.svg"
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box className="flex flex-col items-start !pt-[151px] !pb-0 !pl-0 !pr-0 box-border max-w-full mq925:!pt-[98px] mq925:box-border">
          <Box className="self-stretch flex-1 flex flex-col items-start gap-[49px] mq450:gap-6">
            <img
              className="relative max-h-[420px] min-h-[200px] w-full flex-1 self-stretch rounded-[5px] object-cover"
              alt=""
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop"
            />
            <img
              className="relative max-h-[420px] min-h-[200px] w-full flex-1 self-stretch rounded-[5px] object-cover"
              alt=""
              src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=600&fit=crop"
            />
          </Box>
        </Box>
        <Box className="flex-1 flex flex-col items-start !pt-[158px] !pb-0 !pl-0 !pr-0 box-border min-w-[500px] max-w-full mq925:!pt-[103px] mq925:box-border mq925:min-w-full">
          <Box className="self-stretch flex flex-col items-start gap-[54px] mq450:gap-[27px]">
            <NurseryDetails
              insideTheNurseryExperience={nurseryDetailsInsideTheExperience}
            />
            <NurseryDetails
              insideTheNurseryExperience={nurseryDetailsInsideTheExperience1}
            />
          </Box>
        </Box>
      </Box>
      <Box className="self-stretch flex items-start justify-end max-w-full text-2xl">
        <Box className="w-[1158px] flex flex-col items-start gap-[87px] max-w-full mq1350:gap-[43px] mq925:gap-[22px]">
          <Box className="self-stretch flex flex-col items-start gap-[66px] max-w-full mq1350:gap-[33px] mq925:gap-4">
            {postDetailsItems.map((item, index) => (
              <PostDetails
                key={index}
                postDetailsPadding={item.postDetailsPadding}
                rectangle177={item.rectangle177}
                empoweringYouthThroughSkills={item.empoweringYouthThroughSkills}
                arrowIconTop={item.arrowIconTop}
                arrowIconLeft={item.arrowIconLeft}
              />
            ))}
          </Box>
          <Box className="w-[462px] flex items-start justify-between gap-5 max-w-full mq925:flex-wrap mq925:gap-5">
            <Box className="w-[52px] flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[7px] box-border">
              <div className="self-stretch relative font-semibold mq450:text-[19px]">
                FIRST
              </div>
            </Box>
            <Box className="flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-5">
              <div className="w-[74px] relative inline-block mq450:text-[19px]">
                PREVIOUS
              </div>
            </Box>
            <Box className="flex flex-col items-start !pt-[3px] !pb-0 !pl-0 !pr-0 text-xl">
              <Box className="self-stretch flex items-start justify-between gap-5">
                <div className="relative [text-decoration:underline] font-black mq450:text-base">
                  1
                </div>
                <Box className="flex flex-col items-start !pt-px !pb-0 !pl-0 !pr-0">
                  <div className="relative font-black mq450:text-base">2</div>
                </Box>
              </Box>
            </Box>
            <Box className="flex flex-col items-start !pt-[3px] !pb-0 !pl-0 !pr-5 text-xl">
              <div className="relative font-black mq450:text-base">3</div>
            </Box>
            <Box className="w-[46px] flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[7px] box-border">
              <div className="self-stretch relative mq450:text-[19px]">
                NEXT
              </div>
            </Box>
            <div className="w-[39px] relative font-semibold inline-block mq450:text-[19px]">
              LAST
            </div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default UpdatesContainer;
