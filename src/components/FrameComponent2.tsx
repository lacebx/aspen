import { FunctionComponent } from "react";
import { Box, Typography } from "@mui/material";

export type FrameComponent2Type = {
  className?: string;
};

const FrameComponent2: FunctionComponent<FrameComponent2Type> = ({
  className = "",
}) => {
  return (
    <Box
      className={`flex items-start !pt-0 !pb-12 !pl-[161px] !pr-[161px] box-border max-w-full text-left text-[83px] text-[#000] font-['Graphik_XCond_Trial'] mq925:!pl-10 mq925:!pr-10 mq925:!pb-[31px] mq925:box-border mq1350:!pl-20 mq1350:!pr-20 mq1350:box-border ${className}`}
    >
      <Box className="flex flex-col items-start gap-[66px] max-w-full mq925:gap-[33px] mq450:gap-4">
        <Box className="flex flex-col items-start gap-[35px] max-w-full mq925:gap-[17px]">
          <Box className="flex flex-col items-start gap-7 max-w-full">
            <Box className="w-[87px] h-2 relative bg-[#34c759] z-[1]" />
            <Typography
              className="relative inline-block max-w-full text-balance mq925:text-[41px] mq450:text-[25px]"
              variant="inherit"
              variantMapping={{ inherit: "b" }}
              sx={{ fontWeight: "700" }}
            >
              Equipping Youth with Skills for Independence
            </Typography>
          </Box>
          <div className="relative max-w-full min-h-[320px] text-[27px] leading-[31px] font-['Neue_Montreal'] mq450:text-[22px]">
            Through our TVET sponsorship programme, we remove financial barriers
            to education, enabling students to enroll <br />
            in accredited training institutions where they can specialize in
            fields aligned with market demand.
            <br />
            <br />
            Beyond sponsorship, we offer continuous mentorship, career guidance,
            and personal development support to help <br />
            students navigate both their training and future career paths. We
            focus not only on technical ability, but also building <br />
            confidence, discipline, and a strong work ethic essential qualities
            for long-term success.
            <br />
            <br />
            By connecting learning to opportunity, we empower young people to
            transition into employment, entrepreneurship, <br />
            or further education, these impacts extend beyond individuals, as
            the graduates contribute to their families and their
            <br />
            communities, fostering sustainable growth, economic independence,
            and more opportunities.
          </div>
        </Box>
        <Box className="flex items-end gap-[15px] max-w-full text-[37px] text-[#026e78] mq925:flex-wrap">
          <Box className="flex max-w-full items-start">
            <div className="relative max-w-full whitespace-normal font-semibold underline mq925:text-3xl mq450:text-[22px]">
              DONATE NOW TO SUPPORT OUR WORK
            </div>
          </Box>
          <Box className="flex flex-col items-start justify-end !pt-0 !pb-[7.3px] !pl-0 !pr-0">
            <Box className="w-10 h-[14.7px] relative">
              <img
                className="absolute top-[0px] left-[0px] w-full h-full"
                alt=""
                src="/Arrow-35.svg"
              />
              <img
                className="absolute top-[0px] left-[0px] w-full h-full z-[1]"
                alt=""
                src="/Arrow-35.svg"
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent2;
