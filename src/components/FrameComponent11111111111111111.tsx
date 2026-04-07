import { FunctionComponent } from "react";
import { Box, Typography } from "@mui/material";
import BlogsBottom from "./BlogsBottom";

export type FrameComponent11111111111111111Type = {
  className?: string;
};

const FrameComponent11111111111111111: FunctionComponent<
  FrameComponent11111111111111111Type
> = ({ className = "" }) => {
  return (
    <Box
      className={`self-stretch bg-[#026e78] flex flex-col items-start !pt-14 !pb-[25px] !pl-0.5 !pr-0 box-border relative isolate gap-[21.7px] max-w-full text-left text-[26px] text-[#d1d1d1] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="self-stretch h-[823px] relative bg-[#026e78] hidden z-[0] shrink-0" />
      <img
        className="w-[30px] h-[52px] absolute !!m-[0 important] top-[78px] right-[185px] object-cover z-[2] shrink-0"
        alt=""
        src="/Facebook@2x.png"
      />
      <img
        className="w-[30px] h-[52px] absolute !!m-[0 important] top-[78px] right-[231px] object-cover z-[2] shrink-0"
        alt=""
        src="/LinkedIn@2x.png"
      />
      <img
        className="w-[30px] h-[52px] absolute !!m-[0 important] top-[78px] right-[139px] object-cover z-[2] shrink-0"
        alt=""
        src="/Instagram@2x.png"
      />
      <Box className="self-stretch flex flex-col items-end !pt-0 !pb-[0.3px] !pl-0 !pr-0 box-border gap-[74px] max-w-full shrink-0">
        <Box className="self-stretch flex items-start justify-end !pt-0 !pb-0 !pl-[133px] !pr-[132px] box-border max-w-full">
          <Box className="flex-1 flex flex-col items-end !pt-0 !pb-px !pl-0 !pr-0 box-border gap-[34px] max-w-full">
            <Box className="w-[1640px] flex items-end justify-between gap-5 max-w-full">
              <img
                className="w-[170px] relative max-h-full object-cover z-[1]"
                alt=""
                src="/Logo-5@2x.png"
              />
              <Box className="flex flex-col items-start justify-end !pt-0 !pb-[5px] !pl-0 !pr-0">
                <Box className="flex items-start gap-0.5">
                  <Box className="h-[41px] w-11 relative bg-[#fff] z-[1]" />
                  <Box className="h-[41px] w-11 relative bg-[#fff] z-[1]" />
                  <Box className="h-[41px] w-11 relative bg-[#fff] z-[1]" />
                </Box>
              </Box>
            </Box>
            <Box className="self-stretch h-px relative border-[#fff] border-solid border-t-[1px] box-border z-[1]" />
          </Box>
        </Box>
        <Box className="flex items-start justify-end !pt-0 !pb-3.5 !pl-[132px] !pr-[132px] box-border max-w-full shrink-0">
          <Box className="flex items-end gap-[55px] max-w-full">
            <Box className="w-[697px] flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[55px] box-border gap-14 max-w-full">
              <div className="w-[580px] relative font-medium font-['Neue_Montreal'] inline-block max-w-full z-[1]">{`Aspire Rwanda is a registered NGO dedicated to lifting vulnerable youth, women, and men out of poverty through education and vocational training. `}</div>
              <Box className="self-stretch flex flex-col items-start gap-5 max-w-full text-4xl text-[#fff]">
                <Typography
                  className="self-stretch relative z-[1]"
                  variant="inherit"
                  variantMapping={{ inherit: "b" }}
                  sx={{ fontWeight: "700" }}
                >
                  Subscribe
                </Typography>
                <Box className="w-[580px] border-[#34c759] border-solid border-[1px] box-border flex items-start !pt-0 !pb-0 !pl-5 !pr-0 gap-[69px] max-w-full z-[3] text-[22px] text-[#d1d1d1]">
                  <Box className="w-[235px] flex flex-col items-start !pt-5 !pb-0 !pl-0 !pr-0 box-border shrink-0">
                    <div className="self-stretch relative font-medium whitespace-nowrap z-[1]">
                      Please Enter Your Email Address...
                    </div>
                  </Box>
                  <BlogsBottom
                    blogsBottomWidth="unset"
                    blogsBottomFlex="1"
                    blogsBottomMinWidth="165px"
                    moreBlogs="Subscribe"
                    arrowIconTop="37px"
                  />
                  <Box className="self-stretch w-[580px] relative border-[#34c759] border-solid border-[1px] box-border hidden max-w-full shrink-0" />
                </Box>
              </Box>
              <Box className="w-[331px] flex items-start gap-6 max-w-full text-3xl">
                <Box className="w-[72px] flex items-start">
                  <Box className="h-[72px] flex-1 relative">
                    <Box className="absolute top-[0px] left-[0px] shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)] rounded-[50%] [background:#34c759,_#34c759] w-full h-full z-[1]" />
                    <Box className="absolute w-[calc(100%_-_8px)] top-[4px] right-[4px] left-[4px] h-16">
                      <Box className="absolute top-[0px] left-[0px] rounded-[50%] [background:#026e78,_#34c759] w-full h-full z-[2]" />
                      <img
                        className="absolute top-[14px] left-[15px] w-[35px] h-[35px] object-cover z-[3]"
                        alt=""
                        src="/Chevron-Up@2x.png"
                      />
                    </Box>
                  </Box>
                </Box>
                <Box className="flex-1 flex flex-col items-start !pt-[18px] !pb-0 !pl-0 !pr-0 box-border min-w-[153px]">
                  <div className="self-stretch relative font-medium z-[1]">
                    Back To Top
                  </div>
                </Box>
              </Box>
            </Box>
            <Box className="w-[325px] flex flex-col items-start gap-[59px] max-w-full text-4xl text-[#fff]">
              <Box className="self-stretch flex flex-col items-start gap-[22px]">
                <div className="w-[123px] relative font-medium inline-block z-[1]">
                  Navigation
                </div>
                <div className="self-stretch relative text-3xl [text-decoration:underline] leading-[34px] text-[#d1d1d1] inline-block min-h-[180px] z-[1]">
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
                <div className="w-[237px] relative font-medium inline-block whitespace-nowrap z-[1]">
                  Help Transform Lives
                </div>
                <div className="self-stretch relative text-3xl [text-decoration:underline] text-[#d1d1d1] z-[1]">
                  DONATE
                </div>
              </Box>
            </Box>
            <img
              className="w-[508px] relative max-h-full object-cover max-w-full z-[1]"
              alt=""
              src="/Footer-Base@2x.png"
            />
          </Box>
        </Box>
        <Box className="self-stretch h-[0.3px] relative border-[#fff] border-solid border-t-[0.3px] box-border z-[1]" />
      </Box>
      <Box className="flex items-start !pt-0 !pb-0 !pl-[828px] !pr-[829px] shrink-0 text-xl text-[#fff] font-['Neue_Montreal']">
        <div className="h-6 w-[263px] relative inline-block z-[1]">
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

export default FrameComponent11111111111111111;
