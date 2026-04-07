import { FunctionComponent, useCallback } from "react";
import { Box, Typography } from "@mui/material";
import FooterNavLinks from "./FooterNavLinks";

export type SocialLinksType = {
  className?: string;
};

const SocialLinks: FunctionComponent<SocialLinksType> = ({
  className = "",
}) => {
  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <Box
      className={`relative isolate flex max-w-full flex-col items-start gap-[22px] self-stretch bg-[#026e78] !pb-[22px] !pl-0.5 !pr-0 !pt-14 text-left text-[26px] text-[#f1f5f9] font-['Graphik_XCond_Trial'] box-border mq925:!pb-5 mq925:!pt-9 mq925:box-border mq450:!pt-[23px] mq450:box-border ${className}`}
    >
      <Box className="self-stretch h-[823px] relative bg-[#026e78] hidden z-[0] shrink-0" />
      <Box className="flex items-start !pt-0 !pb-[66px] !pl-[133px] !pr-[132px] box-border max-w-full shrink-0 mq925:!pl-[33px] mq925:!pr-[33px] mq925:!pb-[43px] mq925:box-border mq1350:!pl-[66px] mq1350:!pr-[66px] mq1350:box-border">
        <Box className="w-[1655px] flex flex-col items-end gap-[74px] max-w-full mq925:gap-[37px] mq450:gap-[18px]">
          <Box className="self-stretch flex flex-col items-end !pt-0 !pb-px !pl-0 !pr-0 box-border gap-[34px] max-w-full mq925:gap-[17px]">
            <Box className="w-[1640px] flex items-end justify-between gap-5 max-w-full mq450:flex-wrap mq450:gap-5">
              <img
                className="relative z-[1] h-12 w-[170px] max-h-full object-contain"
                alt="Aspire Rwanda"
                src="/logo.svg"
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
          <Box className="flex items-end gap-[55px] max-w-full mq925:gap-[27px] mq1825:flex-wrap">
            <Box className="w-[697px] flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[55px] box-border gap-14 max-w-full mq925:gap-7 mq925:!pr-[27px] mq925:box-border">
              <div className="w-[580px] relative font-medium font-['Neue_Montreal'] inline-block max-w-full z-[1] mq450:text-[21px]">{`Aspire Rwanda is a registered NGO dedicated to lifting vulnerable youth, women, and men out of poverty through education and vocational training. `}</div>
              <Box className="self-stretch flex flex-col items-start gap-5 max-w-full text-4xl text-[#fff]">
                <Typography
                  className="self-stretch relative z-[1] mq925:text-[29px] mq450:text-[22px]"
                  variant="inherit"
                  variantMapping={{ inherit: "b" }}
                  sx={{ fontWeight: "700" }}
                >
                  Subscribe
                </Typography>
                <Box className="w-[580px] border-[#34c759] border-solid border-[1px] box-border flex items-start !pt-0 !pb-3 !pl-[22px] !pr-[22px] relative isolate gap-[69px] max-w-full z-[3] text-[22px] text-[#d1d1d1] mq925:gap-[34px] mq925:flex-wrap mq450:gap-[17px]">
                  <img
                    className="h-full w-[254px] absolute !!m-[0 important] top-[0px] right-[0px] bottom-[0px] max-h-full z-[1] shrink-0"
                    alt=""
                    src="/Subtract.svg"
                  />
                  <Box className="w-[235px] flex flex-col items-start !pt-5 !pb-0 !pl-0 !pr-0 box-border shrink-0">
                    <div className="self-stretch relative font-medium whitespace-nowrap z-[1] mq450:text-lg">
                      Please Enter Your Email Address...
                    </div>
                  </Box>
                  <Box className="flex items-start !pt-0 !pb-[3.7px] !pl-0 !pr-0 gap-[18px] shrink-0 text-[29px] text-[#fff]">
                    <Box className="h-[25px] w-[42px] relative bg-[#34c759] z-[2]" />
                    <Box className="flex flex-col items-start !pt-[17px] !pb-0 !pl-0 !pr-2.5">
                      <div className="w-[102px] relative font-medium inline-block z-[2] mq450:text-[23px]">
                        Subscribe
                      </div>
                    </Box>
                    <Box className="h-12 flex flex-col items-start !pt-[37px] !pb-0 !pl-0 !pr-0 box-border">
                      <img
                        className="w-[27px] h-[14.7px] relative z-[2]"
                        alt=""
                        src="/Arrow-38.svg"
                      />
                    </Box>
                  </Box>
                  <Box className="h-[65px] w-[580px] relative border-[#34c759] border-solid border-[1px] box-border hidden max-w-full z-[3] shrink-0" />
                </Box>
              </Box>
              <Box className="w-[331px] flex items-start gap-6 max-w-full text-3xl mq450:flex-wrap">
                <Box className="w-[72px] flex items-start">
                  <Box className="h-[72px] flex-1 relative">
                    <Box className="absolute top-[0px] left-[0px] shadow-[0px_4px_4px_rgba(0,_0,_0,_0.25)] rounded-[50%] [background:#34c759,_#34c759] w-full h-full z-[1]" />
                    <Box className="absolute w-[calc(100%_-_8px)] top-[4px] right-[4px] left-[4px] h-16">
                      <Box className="absolute top-[0px] left-[0px] rounded-[50%] [background:#026e78,_#34c759] w-full h-full z-[2]" />
                      <svg
                        className="absolute left-[15px] top-[14px] z-[3] h-[35px] w-[35px] text-white"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
                      </svg>
                    </Box>
                  </Box>
                </Box>
                <Box className="flex min-w-[153px] flex-1 flex-col items-start !pt-[18px] !pb-0 !pl-0 !pr-0 box-border">
                  <button
                    type="button"
                    className="relative z-[1] cursor-pointer text-left font-medium text-[#f8fafc] underline decoration-[#34c759] underline-offset-4 hover:text-white mq925:text-2xl mq450:text-lg"
                    onClick={scrollToTop}
                  >
                    Back To Top
                  </button>
                </Box>
              </Box>
            </Box>
            <Box className="w-[325px] flex flex-col items-start gap-[59px] max-w-full text-4xl text-[#fff] mq450:gap-[29px]">
              <Box className="flex flex-col items-start gap-[22px] self-stretch">
                <div className="relative z-[1] inline-block w-[123px] font-medium mq925:text-[29px] mq450:text-[22px]">
                  Navigation
                </div>
                <FooterNavLinks className="min-h-0" />
              </Box>
              <Box className="self-stretch flex flex-col items-start gap-[22px]">
                <div className="w-[237px] relative font-medium inline-block whitespace-nowrap z-[1] mq925:text-[29px] mq450:text-[22px]">
                  Help Transform Lives
                </div>
                <div className="self-stretch relative text-3xl [text-decoration:underline] text-[#d1d1d1] z-[1] mq925:text-2xl mq450:text-lg">
                  DONATE
                </div>
              </Box>
            </Box>
            <Box className="relative z-[1] h-[320px] w-full max-w-[508px] rounded-lg bg-gradient-to-t from-[#024e5a] to-[#34c759]/30" />
          </Box>
        </Box>
      </Box>
      <Box className="self-stretch h-[0.3px] relative border-[#fff] border-solid border-t-[0.3px] box-border z-[1] shrink-0" />
      <Box className="flex items-start !pt-0 !pb-0 !pl-[828px] !pr-[829px] shrink-0 text-xl text-[#fff] font-['Neue_Montreal'] mq925:!pl-[207px] mq925:!pr-[207px] mq925:box-border mq1350:!pl-[414px] mq1350:!pr-[414px] mq1350:box-border">
        <div className="h-6 w-[263px] relative inline-block z-[1] mq450:text-base">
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

export default SocialLinks;
