import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box } from "@mui/material";

export type FrameComponent111111Type = {
  className?: string;
  jan?: string;
  /** e.g. "15th" — February must not use 30 (invalid date) */
  dayOfMonth?: string;

  /** Style props */
  frameBoxPadding?: CSSProperties["padding"];
  frameBoxPadding1?: CSSProperties["padding"];
  janWidth?: CSSProperties["width"];
  frameBoxPadding2?: CSSProperties["padding"];
};

const FrameComponent111111: FunctionComponent<FrameComponent111111Type> = ({
  className = "",
  frameBoxPadding,
  frameBoxPadding1,
  jan,
  dayOfMonth = "15th",
  janWidth,
  frameBoxPadding2,
}) => {
  const frameBox4Style: CSSProperties = useMemo(() => {
    return {
      padding: frameBoxPadding,
    };
  }, [frameBoxPadding]);

  const frameBox5Style: CSSProperties = useMemo(() => {
    return {
      padding: frameBoxPadding1,
    };
  }, [frameBoxPadding1]);

  const janStyle: CSSProperties = useMemo(() => {
    return {
      width: janWidth,
    };
  }, [janWidth]);

  const frameBox6Style: CSSProperties = useMemo(() => {
    return {
      padding: frameBoxPadding2,
    };
  }, [frameBoxPadding2]);

  return (
    <Box
      className={`w-[179px] bg-[#026e78] flex flex-col items-start !pt-2.5 !pb-3.5 !pl-[26px] !pr-[26px] box-border text-left text-xl text-[#fff] font-['Graphik_XCond_Trial'] ${className}`}
      style={frameBox4Style}
    >
      <Box className="w-[179px] h-36 relative bg-[#026e78] hidden z-[1] shrink-0" />
      <Box
        className="flex shrink-0 items-start !pb-2 !pl-2.5 !pr-2.5 !pt-0"
        style={frameBox5Style}
      >
        <div className="relative z-[2] font-semibold leading-none">{dayOfMonth}</div>
      </Box>
      <Box className="relative flex shrink-0 items-start !pb-0 !pl-0 !pr-0 !pt-0 text-[76px] leading-none">
        <div className="relative z-[1] inline-block font-semibold" style={janStyle}>
          {jan}
        </div>
      </Box>
      <Box
        className="relative flex shrink-0 items-start !pb-0 !pl-2.5 !pr-2.5 !pt-0"
        style={frameBox6Style}
      >
        <div className="relative font-semibold z-[2]">2026</div>
      </Box>
    </Box>
  );
};

export default FrameComponent111111;
