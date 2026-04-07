import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type ProjectsInnerType = {
  className?: string;
};

const ProjectsInner: FunctionComponent<ProjectsInnerType> = ({
  className = "",
}) => {
  return (
    <Box
      className={`self-stretch flex items-start !pt-0 !pb-0 !pl-px !pr-0 box-border max-w-full text-left text-[33px] text-[#000] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="flex-1 flex flex-col items-start gap-[46px] max-w-full mq925:gap-[23px]">
        <Box className="rounded-[7px] border-[#026e78] border-solid border-[1px] flex items-start !pt-1.5 !pb-[5px] !pl-[23px] !pr-[22px]">
          <Box className="h-[55px] w-[170px] relative rounded-[7px] border-[#026e78] border-solid border-[1px] box-border hidden shrink-0" />
          <div className="w-[123px] relative inline-block whitespace-nowrap z-[1] shrink-0">
            Our Projects
          </div>
        </Box>
        <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-[3px] !pr-0 box-border max-w-full text-[35px] text-[#fff]">
          <Box className="flex-1 flex items-start gap-9 max-w-full mq925:gap-[18px] mq1825:flex-wrap">
            <Box className="flex-1 rounded-xl flex flex-col items-start !pt-[272px] !pb-[59px] !pl-11 !pr-5 box-border relative isolate min-h-[400px] bg-gradient-to-br from-[#024e5a] via-[#026e78] to-[#0a8a9e] bg-cover bg-no-repeat bg-[top] min-w-[min(598px,100%)] max-w-full mq925:!pl-[22px] mq925:!pt-[177px] mq925:!pb-[38px] mq925:box-border mq925:min-w-full mq1825:flex-1">
              <img
                className="w-[797px] h-[589px] relative rounded-xl object-cover hidden max-w-full z-[0] shrink-0"
                alt=""
                src="/Rectangle-211@2x.png"
              />
              <Box className="flex items-start !pt-0 !pb-0 !pl-[9px] !pr-[9px] shrink-0">
                <div className="w-[134px] relative font-medium inline-block [text-shadow:0px_4px_4px_rgba(0,_0,_0,_0.25)] z-[1] mq925:text-[28px] mq450:text-[21px]">
                  CHILDREN’S
                </div>
              </Box>
              <div className="w-[494px] h-[216px] relative text-[90px] font-medium inline-block [text-shadow:0px_4px_4px_rgba(0,_0,_0,_0.25)] max-w-full z-[2] shrink-0 mq925:text-[45px] mq450:text-[27px]">
                ASPIRE NURSERY SCHOOL
              </div>
              <img
                className="w-[40.1px] h-[49.5px] absolute !!m-[0 important] right-[67.2px] bottom-[89px] object-contain z-[1] shrink-0"
                alt=""
                src="/Arrow-38.svg"
              />
            </Box>
            <Box className="flex-[0.985] rounded-xl flex flex-col items-start !pt-[272px] !pb-[59px] !pl-[55px] !pr-5 box-border relative isolate min-h-[400px] bg-gradient-to-br from-[#1a4d4a] via-[#026e78] to-[#34c759] bg-cover bg-no-repeat bg-[top] min-w-[min(598px,100%)] max-w-full mq925:!pl-[27px] mq925:!pt-[177px] mq925:!pb-[38px] mq925:box-border mq925:min-w-full mq1825:flex-1">
              <img
                className="w-[797px] h-[589px] relative rounded-xl object-cover hidden max-w-full z-[0] shrink-0"
                alt=""
                src="/Rectangle-212@2x.png"
              />
              <Box className="flex items-start !pt-0 !pb-0 !pl-[9px] !pr-[9px] shrink-0">
                <div className="w-[97px] relative font-medium inline-block [text-shadow:0px_4px_4px_rgba(0,_0,_0,_0.25)] z-[1] mq925:text-[28px] mq450:text-[21px]">
                  YOUTH’S
                </div>
              </Box>
              <div className="w-[566px] h-[216px] relative text-[90px] font-medium inline-block [text-shadow:0px_4px_4px_rgba(0,_0,_0,_0.25)] max-w-full z-[2] shrink-0 mq925:text-[45px] mq450:text-[27px]">
                TVET SPONSORSHIP
                <br />
                PROGRAM
              </div>
              <img
                className="w-[40.1px] h-[49.5px] absolute !!m-[0 important] right-[56.2px] bottom-[89px] object-contain z-[1] shrink-0"
                alt=""
                src="/Arrow-38.svg"
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ProjectsInner;
