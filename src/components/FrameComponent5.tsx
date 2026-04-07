import { FunctionComponent } from "react";
import { Box, Typography } from "@mui/material";

export type FrameComponent5Type = {
  className?: string;
};

const FrameComponent5: FunctionComponent<FrameComponent5Type> = ({
  className = "",
}) => {
  return (
    <Box
      className={`self-stretch bg-[#026e78] flex flex-col items-start !pt-14 !pb-[25px] !pl-0.5 !pr-0 box-border gap-[22px] max-w-full z-[2] text-left text-[26px] text-[#d1d1d1] font-['Graphik_XCond_Trial'] mq925:!pt-9 mq925:!pb-5 mq925:box-border mq450:!pt-[23px] mq450:box-border ${className}`}
    >
      <Box className="self-stretch h-[823px] relative bg-[#026e78] hidden shrink-0" />
      <Box className="flex items-start !pt-0 !pb-3 !pl-[148px] !pr-[148px] box-border max-w-full shrink-0 mq925:!pl-[74px] mq925:!pr-[74px] mq925:box-border">
        <img
          className="w-[170px] relative max-h-full object-cover z-[3]"
          alt=""
          src="/Logo-5@2x.png"
        />
      </Box>
      <Box className="self-stretch flex items-start justify-center !pt-0 !pb-[52px] !pl-[21px] !pr-5 box-border max-w-full shrink-0">
        <Box className="self-stretch w-[1656px] relative border-[#fff] border-solid border-t-[1px] box-border max-w-full z-[3]" />
      </Box>
      <Box className="self-stretch flex items-start !pt-0 !pb-[66px] !pl-[148px] !pr-[132px] box-border max-w-full shrink-0 mq925:!pl-[37px] mq925:!pr-[33px] mq925:!pb-[43px] mq925:box-border mq1350:!pl-[74px] mq1350:!pr-[66px] mq1350:box-border">
        <Box className="flex-1 flex items-end gap-[55px] max-w-full mq925:gap-[27px] mq1850:flex-wrap">
          <Box className="w-[697px] flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[55px] box-border gap-14 max-w-full mq925:gap-7 mq925:!pr-[27px] mq925:box-border">
            <div className="w-[580px] relative font-medium font-['Neue_Montreal'] inline-block max-w-full z-[3] mq450:text-[21px]">{`Aspire Rwanda is a registered NGO dedicated to lifting vulnerable youth, women, and men out of poverty through education and vocational training. `}</div>
            <Box className="self-stretch flex flex-col items-start gap-5 max-w-full text-4xl text-[#fff]">
              <Typography
                className="self-stretch relative z-[3] mq925:text-[29px] mq450:text-[22px]"
                variant="inherit"
                variantMapping={{ inherit: "b" }}
                sx={{ fontWeight: "700" }}
              >
                Subscribe
              </Typography>
              <Box className="w-[580px] border-[#34c759] border-solid border-[1px] box-border flex items-start !pt-0 !pb-0 !pl-5 !pr-0 gap-[69px] max-w-full z-[5] text-[22px] text-[#d1d1d1] mq925:gap-[34px] mq925:flex-wrap mq925:!pr-5 mq925:!pb-5 mq925:box-border mq450:gap-[17px]">
                <Box className="w-[235px] flex flex-col items-start !pt-5 !pb-0 !pl-0 !pr-0 box-border shrink-0">
                  <div className="self-stretch relative font-medium whitespace-nowrap z-[3] mq450:text-lg">
                    Please Enter Your Email Address...
                  </div>
                </Box>
                <Box className="h-[65px] flex-1 relative min-w-[165px] shrink-0 text-[29px] text-[#fff]">
                  <div className="absolute top-[17px] left-[60px] font-medium z-[4] mq450:text-[23px]">
                    Subscribe
                  </div>
                  <Box className="absolute top-[0px] left-[0px] w-full h-full">
                    <img
                      className="absolute top-[0px] left-[0px] w-full h-full z-[3]"
                      alt=""
                      src="/Subtract.svg"
                    />
                    <img
                      className="absolute top-[37px] left-[190px] w-[27px] h-[14.7px] z-[4]"
                      alt=""
                      src="/Arrow-35.svg"
                    />
                    <Box className="absolute top-[0px] left-[0px] bg-[#34c759] w-[42px] h-[25px] z-[4]" />
                  </Box>
                </Box>
                <Box className="self-stretch w-[580px] relative border-[#34c759] border-solid border-[1px] box-border hidden max-w-full shrink-0" />
              </Box>
            </Box>
            <Box className="w-[331px] flex items-start gap-6 max-w-full text-3xl mq450:flex-wrap">
              <Box className="w-[72px] flex items-start">
                <Box className="h-[72px] flex-1 relative">
                  <Box className="absolute top-[0px] left-[0px] shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)] rounded-[50%] [background:#34c759,_#34c759] w-full h-full z-[3]" />
                  <Box className="absolute w-[calc(100%_-_8px)] top-[4px] right-[4px] left-[4px] h-16">
                    <Box className="absolute top-[0px] left-[0px] rounded-[50%] [background:#026e78,_#34c759] w-full h-full z-[4]" />
                    <img
                      className="absolute top-[14px] left-[15px] w-[35px] h-[35px] object-cover z-[5]"
                      alt=""
                      src="/Chevron-Up@2x.png"
                    />
                  </Box>
                </Box>
              </Box>
              <Box className="flex-1 flex flex-col items-start !pt-[18px] !pb-0 !pl-0 !pr-0 box-border min-w-[153px]">
                <div className="self-stretch relative font-medium z-[3] mq925:text-2xl mq450:text-lg">
                  Back To Top
                </div>
              </Box>
            </Box>
          </Box>
          <Box className="w-[325px] flex flex-col items-start gap-[59px] max-w-full text-4xl text-[#fff] mq450:gap-[29px]">
            <Box className="self-stretch flex flex-col items-start gap-[22px]">
              <div className="w-[123px] relative font-medium inline-block z-[3] mq925:text-[29px] mq450:text-[22px]">
                Navigation
              </div>
              <div className="self-stretch relative text-3xl [text-decoration:underline] leading-[34px] text-[#d1d1d1] inline-block min-h-[180px] z-[3] mq925:text-2xl mq450:text-lg">
                HOME
                <br />
                ABOUT WORK
                <br />
                BLOG
                <br />
                CONTACT
              </div>
            </Box>
            <Box className="self-stretch flex flex-col items-start gap-[22px]">
              <div className="w-[237px] relative font-medium inline-block whitespace-nowrap z-[3] mq925:text-[29px] mq450:text-[22px]">
                Help Transform Lives
              </div>
              <div className="self-stretch relative text-3xl [text-decoration:underline] text-[#d1d1d1] z-[3] mq925:text-2xl mq450:text-lg">
                DONATE
              </div>
            </Box>
          </Box>
          <img
            className="w-[508px] relative max-h-full object-cover max-w-full z-[3]"
            alt=""
            src="/Footer-Base@2x.png"
          />
        </Box>
      </Box>
      <Box className="self-stretch h-[0.3px] relative border-[#fff] border-solid border-t-[0.3px] box-border z-[3] shrink-0" />
      <Box className="flex items-start !pt-0 !pb-0 !pl-[828px] !pr-[829px] shrink-0 text-xl text-[#fff] font-['Neue_Montreal'] mq925:!pl-[207px] mq925:!pr-[207px] mq925:box-border mq1350:!pl-[414px] mq1350:!pr-[414px] mq1350:box-border">
        <div className="h-6 w-[263px] relative inline-block z-[3] mq450:text-base">
          <Typography variant="inherit" variantMapping={{ inherit: "span" }}>
            ©
          </Typography>
          <Typography
            variant="inherit"
            variantMapping={{ inherit: "span" }}
            sx={{ fontFamily: "'Graphik XCond Trial'" }}
          >
            {" "}
            2026 Aspire Rwanda. All rights reserved.
          </Typography>
        </div>
      </Box>
    </Box>
  );
};

export default FrameComponent5;
