import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box } from "@mui/material";

export type FrameComponent1111Type = {
  className?: string;
  empoweringYouthAndChildren?: string;
  weEquipYoungPeopleWithSkills?: string;
  creatingChangeThatLasts?: string;
  everyProgramFocusesOnDelivering?: string;

  /** Style props */
  frameBoxPadding?: CSSProperties["padding"];
  frameIconWidth?: CSSProperties["width"];
  youthProgramsPadding?: CSSProperties["padding"];
  empoweringYouthAndWidth?: CSSProperties["width"];
  frameBoxMinWidth?: CSSProperties["minWidth"];
  frameBoxPadding1?: CSSProperties["padding"];
  frameBoxMinWidth1?: CSSProperties["minWidth"];
  creatingChangeThatWidth?: CSSProperties["width"];
  everyProgramFocusesAlignSelf?: CSSProperties["alignSelf"];
  everyProgramFocusesWidth?: CSSProperties["width"];
  everyProgramFocusesDisplay?: CSSProperties["display"];
};

const FrameComponent1111: FunctionComponent<FrameComponent1111Type> = ({
  className = "",
  frameBoxPadding,
  frameIconWidth,
  youthProgramsPadding,
  empoweringYouthAndChildren,
  empoweringYouthAndWidth,
  weEquipYoungPeopleWithSkills,
  frameBoxMinWidth,
  frameBoxPadding1,
  frameBoxMinWidth1,
  creatingChangeThatLasts,
  creatingChangeThatWidth,
  everyProgramFocusesOnDelivering,
  everyProgramFocusesAlignSelf,
  everyProgramFocusesWidth,
  everyProgramFocusesDisplay,
}) => {
  const frameBoxStyle: CSSProperties = useMemo(() => {
    return {
      padding: frameBoxPadding,
    };
  }, [frameBoxPadding]);

  const frameIconStyle: CSSProperties = useMemo(() => {
    return {
      width: frameIconWidth,
    };
  }, [frameIconWidth]);

  const youthProgramsStyle: CSSProperties = useMemo(() => {
    return {
      padding: youthProgramsPadding,
    };
  }, [youthProgramsPadding]);

  const empoweringYouthAndStyle: CSSProperties = useMemo(() => {
    return {
      width: empoweringYouthAndWidth,
    };
  }, [empoweringYouthAndWidth]);

  const frameBox1Style: CSSProperties = useMemo(() => {
    return {
      minWidth: frameBoxMinWidth,
    };
  }, [frameBoxMinWidth]);

  const frameBox2Style: CSSProperties = useMemo(() => {
    return {
      padding: frameBoxPadding1,
    };
  }, [frameBoxPadding1]);

  const frameBox3Style: CSSProperties = useMemo(() => {
    return {
      minWidth: frameBoxMinWidth1,
    };
  }, [frameBoxMinWidth1]);

  const creatingChangeThatStyle: CSSProperties = useMemo(() => {
    return {
      width: creatingChangeThatWidth,
    };
  }, [creatingChangeThatWidth]);

  const everyProgramFocusesStyle: CSSProperties = useMemo(() => {
    return {
      alignSelf: everyProgramFocusesAlignSelf,
      width: everyProgramFocusesWidth,
      display: everyProgramFocusesDisplay,
    };
  }, [
    everyProgramFocusesAlignSelf,
    everyProgramFocusesWidth,
    everyProgramFocusesDisplay,
  ]);

  return (
    <Box
      className={`flex max-w-full w-full flex-wrap content-start items-start gap-x-8 gap-y-6 self-stretch text-left text-[35px] text-[#fff] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box
        className="h-[103px] w-[107px] rounded border-[#2da058] border-solid border-[1px] box-border flex items-start !pt-0 !pb-2 !pl-0.5 !pr-0.5 z-[1]"
        style={frameBoxStyle}
      >
        <Box className="h-[103px] w-[107px] relative rounded border-[#2da058] border-solid border-[1px] box-border hidden shrink-0" />
        <img
          className="h-[91px] w-[97px] relative rounded-[21.9px] z-[2] shrink-0"
          alt=""
          src="/Frame-3855.svg"
          style={frameIconStyle}
        />
      </Box>
      <Box
        className="flex min-w-0 max-w-[663px] flex-1 flex-col items-start !pt-2 !pr-3 box-border mq925:min-w-full"
        style={youthProgramsStyle}
      >
        <Box className="flex max-w-full flex-col items-start gap-2 self-stretch">
          <div
            className="relative z-[1] max-w-full font-semibold leading-snug"
            style={empoweringYouthAndStyle}
          >
            {empoweringYouthAndChildren}
          </div>
          <div className="relative z-[1] max-w-full text-[23px] leading-snug font-['Neue_Montreal']">
            {weEquipYoungPeopleWithSkills}
          </div>
        </Box>
      </Box>
      <Box
        className="flex min-w-0 flex-1 flex-wrap items-start gap-6 mq925:min-w-full"
        style={frameBox1Style}
      >
        <Box
          className="h-[103px] w-[107px] rounded border-[#2da058] border-solid border-[1px] box-border flex items-start !pt-[33px] !pb-9 !pl-[35px] !pr-[33px] z-[1]"
          style={frameBox2Style}
        >
          <Box className="h-[103px] w-[107px] relative rounded border-[#2da058] border-solid border-[1px] box-border hidden shrink-0" />
          <img
            className="h-[30px] w-[36.6px] relative z-[2] shrink-0"
            alt=""
            src="/Group-41.svg"
          />
        </Box>
        <Box
          className="box-border flex min-w-0 max-w-full flex-1 flex-col items-start !pt-2 mq925:min-w-full"
          style={frameBox3Style}
        >
          <Box className="flex max-w-full flex-col items-start gap-2 self-stretch">
            <div
              className="relative z-[1] max-w-full font-semibold leading-snug"
              style={creatingChangeThatStyle}
            >
              {creatingChangeThatLasts}
            </div>
            <div
              className="relative z-[1] max-w-full text-[23px] leading-snug font-['Neue_Montreal']"
              style={everyProgramFocusesStyle}
            >
              {everyProgramFocusesOnDelivering}
            </div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent1111;
