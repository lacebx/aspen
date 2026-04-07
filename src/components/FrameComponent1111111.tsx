import { FunctionComponent, useCallback } from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export type FrameComponent1111111Type = {
  className?: string;
};

const FrameComponent1111111: FunctionComponent<FrameComponent1111111Type> = ({
  className = "",
}) => {
  const navigate = useNavigate();

  const onHOMETextClick = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const onABOUTTextClick = useCallback(() => {
    navigate("/about");
  }, [navigate]);

  const onWORKTextClick = useCallback(() => {
    navigate("/tvet-sponsorship-program");
  }, [navigate]);

  const onBLOGTextClick = useCallback(() => {
    navigate("/blog");
  }, [navigate]);

  return (
    <Box
      className={`self-stretch flex items-start !pt-0 !pb-[191px] !pl-0 !pr-0 box-border max-w-full text-left text-xl text-[#000] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="flex-1 bg-[#fff] flex items-start justify-center !pt-3.5 !pb-[33px] !pl-[46px] !pr-5 box-border top-[0] z-[99] sticky max-w-full">
        <Box className="h-[123px] w-[1922px] relative bg-[#fff] hidden max-w-full shrink-0" />
        <Box className="flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[30px] shrink-0">
          <img
            className="self-stretch flex-1 relative max-w-full overflow-hidden max-h-full object-cover z-[2] cursor-pointer"
            alt=""
            src="/Logo-3@2x.png"
            onClick={onHOMETextClick}
          />
        </Box>
        <Box className="flex flex-col items-start !pt-[30px] !pb-0 !pl-0 !pr-[39px] shrink-0">
          <Box className="w-px h-[38px] relative border-[#000] border-solid border-r-[1px] box-border z-[2]" />
        </Box>
        <Box className="w-[117.1px] flex flex-col items-start !pt-[39px] !pb-0 !pl-0 !pr-0 box-border shrink-0">
          <Box className="self-stretch h-[17px] relative">
            <div
              className="absolute top-[0px] left-[0px] font-medium inline-block w-[47px] h-[17px] z-[1] cursor-pointer"
              onClick={onHOMETextClick}
            >
              HOME
            </div>
            <div
              className="absolute top-[0px] left-[70.1px] font-medium inline-block w-[47px] h-[17px] cursor-pointer z-[1]"
              onClick={onABOUTTextClick}
            >
              ABOUT
            </div>
          </Box>
        </Box>
        <Box className="flex flex-col items-start !pt-[34px] !pb-0 !pl-0 !pr-3.5 shrink-0">
          <img
            className="w-[22px] h-[33px] relative object-cover z-[2]"
            alt=""
            src="/Expand-Arrow1@2x.png"
          />
        </Box>
        <Box className="w-[44.4px] flex flex-col items-start !pt-[39px] !pb-0 !pl-0 !pr-0.5 box-border shrink-0">
          <div
            className="self-stretch h-[17px] relative font-medium inline-block shrink-0 z-[1] cursor-pointer"
            onClick={onWORKTextClick}
          >
            WORK
          </div>
        </Box>
        <Box className="flex flex-col items-start !pt-[34px] !pb-0 !pl-0 !pr-[18px] shrink-0">
          <img
            className="w-[22px] h-[33px] relative object-cover z-[2]"
            alt=""
            src="/Expand-Arrow1@2x.png"
          />
        </Box>
        <Box className="flex flex-col items-start !pt-[39px] !pb-0 !pl-0 !pr-0 shrink-0">
          <Box className="flex items-start gap-5">
            <div className="h-[17px] w-[65.1px] relative font-medium inline-block shrink-0 z-[1]">
              STORIES
            </div>
            <div
              className="h-[17px] relative font-medium inline-block min-w-[63.3px] cursor-pointer z-[1]"
              onClick={onBLOGTextClick}
            >
              BLOG
            </div>
          </Box>
        </Box>
        <Box className="flex flex-col items-start !pt-[39px] !pb-0 !pl-0 !pr-5 box-border max-w-full shrink-0">
          <div className="w-[65.1px] h-[17px] relative font-medium inline-block shrink-0 z-[1]">
            CONTACT
          </div>
        </Box>
        <Box className="w-[414px] flex flex-col items-start !pt-[18px] !pb-0 !pl-0 !pr-[15px] box-border max-w-full shrink-0">
          <Box className="w-[399px] h-[58px] flex items-start relative isolate">
            <img
              className="h-[19px] w-6 absolute !!m-[0 important] top-[0px] left-[1px] object-contain z-[4]"
              alt=""
              src="/Line-9.svg"
            />
            <Box className="h-full w-full absolute !!m-[0 important] top-[0px] right-[0px] bottom-[0px] left-[0px]">
              <img
                className="absolute h-full w-full top-[0px] right-[0px] bottom-[0px] left-[0px] max-w-full overflow-hidden max-h-full z-[3]"
                alt=""
                src="/Subtract1.svg"
              />
              <img
                className="absolute top-[12px] left-[324px] w-[34px] h-[34px] object-cover z-[4]"
                alt=""
                src="/Search@2x.png"
              />
            </Box>
          </Box>
        </Box>
        <Box className="flex flex-col items-start !pt-[18px] !pb-0 !pl-0 !pr-0 shrink-0 text-[22px] text-[#fff]">
          <Box className="bg-[#026e78] flex items-start !pt-4 !pb-4 !pl-[41px] !pr-[41px] z-[2]">
            <Box className="h-[58px] w-[143px] relative bg-[#026e78] hidden shrink-0" />
            <Typography
              className="w-[60px] relative inline-block z-[3] shrink-0"
              variant="inherit"
              variantMapping={{ inherit: "b" }}
              sx={{ fontWeight: "700" }}
            >
              DONATE
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent1111111;
