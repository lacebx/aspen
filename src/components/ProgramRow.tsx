import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box } from "@mui/material";

export type ProgramRowType = {
  className?: string;
  program?: string;
  allPrograms?: string;

  /** Style props */
  programRowPadding?: CSSProperties["padding"];
  programWidth?: CSSProperties["width"];
  allProgramsWidth?: CSSProperties["width"];
};

const ProgramRow: FunctionComponent<ProgramRowType> = ({
  className = "",
  programRowPadding,
  program,
  programWidth,
  allPrograms,
  allProgramsWidth,
}) => {
  const programRowStyle: CSSProperties = useMemo(() => {
    return {
      padding: programRowPadding,
    };
  }, [programRowPadding]);

  const programStyle: CSSProperties = useMemo(() => {
    return {
      width: programWidth,
    };
  }, [programWidth]);

  const allProgramsStyle: CSSProperties = useMemo(() => {
    return {
      width: allProgramsWidth,
    };
  }, [allProgramsWidth]);

  return (
    <Box
      className={`flex items-start !pt-0 !pb-[17px] !pl-[49px] !pr-[55px] shrink-0 text-left text-[26px] text-[#000] font-['Graphik_XCond_Trial'] mq450:!pl-5 mq450:!pr-5 mq450:box-border ${className}`}
      style={programRowStyle}
    >
      <Box className="flex flex-col items-start gap-[22px]">
        <Box className="flex items-start !pt-0 !pb-0 !pl-[5px] !pr-[5px]">
          <div
            className="w-[73px] relative font-semibold inline-block z-[2] mq450:text-[21px]"
            style={programStyle}
          >
            {program}
          </div>
        </Box>
        <Box className="w-[312px] flex flex-col items-end !pt-0 !pb-px !pl-0 !pr-0 box-border gap-[17px] text-3xl">
          <Box className="self-stretch flex items-start justify-between gap-5">
            <div
              className="w-[115px] relative inline-block whitespace-nowrap z-[2] mq450:text-lg mq925:text-2xl"
              style={allProgramsStyle}
            >
              {allPrograms}
            </div>
            <Box className="flex flex-col items-start !pt-px !pb-0 !pl-0 !pr-0">
              <img
                className="w-[22px] h-[33px] relative object-cover z-[2]"
                alt=""
                src="/Expand-Arrow1@2x.png"
              />
            </Box>
          </Box>
          <Box className="self-stretch h-px relative border-[#000] border-solid border-t-[1px] box-border z-[2]" />
        </Box>
      </Box>
    </Box>
  );
};

export default ProgramRow;
