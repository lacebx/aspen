import {
  FunctionComponent,
  useMemo,
  type CSSProperties,
  useCallback,
} from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export type HeaderType = {
  className?: string;
  logo3?: string;
  subtract?: string;

  /** Style props */
  headerPadding?: CSSProperties["padding"];
  headerTop?: CSSProperties["top"];
  headerPosition?: CSSProperties["position"];
  groupDivTop?: CSSProperties["top"];
  groupDivPosition?: CSSProperties["position"];
  hOMEDisplay?: CSSProperties["display"];
  hOMEWidth?: CSSProperties["width"];
  hOMEHeight?: CSSProperties["height"];
  aBOUTDisplay?: CSSProperties["display"];
  aBOUTWidth?: CSSProperties["width"];
  aBOUTHeight?: CSSProperties["height"];
  wORKHeight?: CSSProperties["height"];
  wORKDisplay?: CSSProperties["display"];
  sTORIESHeight?: CSSProperties["height"];
  bLOGHeight?: CSSProperties["height"];
  cONTACTHeight?: CSSProperties["height"];
  dONATEFontWeight?: CSSProperties["fontWeight"];
};

const chevronDown = (
  <svg
    className="w-[22px] h-[33px] text-[#026e78] shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden
  >
    <path d="M7 10l5 5 5-5z" />
  </svg>
);

const Header: FunctionComponent<HeaderType> = ({
  className = "",
  headerPadding,
  headerTop,
  headerPosition,
  groupDivTop,
  groupDivPosition,
  logo3 = "/logo.svg",
  hOMEDisplay,
  hOMEWidth,
  hOMEHeight,
  aBOUTDisplay,
  aBOUTWidth,
  aBOUTHeight,
  wORKHeight,
  wORKDisplay,
  sTORIESHeight,
  bLOGHeight,
  cONTACTHeight,
  subtract = "/Subtract1.svg",
  dONATEFontWeight,
}) => {
  const frameBoxStyle: CSSProperties = useMemo(() => {
    return {
      padding: headerPadding,
      top: headerTop,
      position: headerPosition,
    };
  }, [headerPadding, headerTop, headerPosition]);

  const groupBoxStyle: CSSProperties = useMemo(() => {
    return {
      top: groupDivTop,
      position: groupDivPosition,
    };
  }, [groupDivTop, groupDivPosition]);

  const hOMEStyle: CSSProperties = useMemo(() => {
    return {
      display: hOMEDisplay,
      width: hOMEWidth,
      height: hOMEHeight,
    };
  }, [hOMEDisplay, hOMEWidth, hOMEHeight]);

  const aBOUTStyle: CSSProperties = useMemo(() => {
    return {
      display: aBOUTDisplay,
      width: aBOUTWidth,
      height: aBOUTHeight,
    };
  }, [aBOUTDisplay, aBOUTWidth, aBOUTHeight]);

  const wORKStyle: CSSProperties = useMemo(() => {
    return {
      height: wORKHeight,
      display: wORKDisplay,
    };
  }, [wORKHeight, wORKDisplay]);

  const sTORIESStyle: CSSProperties = useMemo(() => {
    return {
      height: sTORIESHeight,
    };
  }, [sTORIESHeight]);

  const bLOGStyle: CSSProperties = useMemo(() => {
    return {
      height: bLOGHeight,
    };
  }, [bLOGHeight]);

  const cONTACTStyle: CSSProperties = useMemo(() => {
    return {
      height: cONTACTHeight,
    };
  }, [cONTACTHeight]);

  const dONATEStyle: CSSProperties = useMemo(() => {
    return {
      fontWeight: dONATEFontWeight,
    };
  }, [dONATEFontWeight]);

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
      className={`box-border max-w-full self-stretch overflow-visible !pb-1 !pl-0 !pr-0 !pt-0 text-left text-xl text-[#000] font-['Graphik_XCond_Trial'] ${className}`}
      style={frameBoxStyle}
    >
      <Box
        className="sticky top-0 z-[99] box-border flex min-w-0 max-w-full flex-1 flex-wrap items-center justify-center gap-x-2 gap-y-3 overflow-visible bg-[#fff] !px-3 !py-3 shadow-[0_1px_0_0_rgba(0,0,0,0.06)] mq1350:!px-3"
        style={groupBoxStyle}
      >
        <Box className="h-[123px] w-[1922px] relative bg-[#fff] hidden max-w-full shrink-0" />
        <Box className="flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[30px] shrink-0">
          <img
            className="self-stretch flex-1 relative max-w-full overflow-hidden max-h-full object-cover z-[2] cursor-pointer"
            alt=""
            src={logo3}
            onClick={onHOMETextClick}
          />
        </Box>
        <Box className="flex flex-col items-start !pt-[30px] !pb-0 !pl-0 !pr-[39px] shrink-0">
          <Box className="w-px h-[38px] relative border-[#000] border-solid border-r-[1px] box-border z-[2]" />
        </Box>
        <Box className="w-[117.1px] flex flex-col items-start !pt-[39px] !pb-0 !pl-0 !pr-0 box-border shrink-0">
          <Box className="self-stretch h-[17px] relative">
            <div
              className="absolute top-[0px] left-[0px] font-medium whitespace-nowrap z-[1] cursor-pointer"
              style={hOMEStyle}
              onClick={onHOMETextClick}
            >
              HOME
            </div>
            <div
              className="absolute top-[0px] left-[70.1px] font-medium whitespace-nowrap cursor-pointer z-[1]"
              onClick={onABOUTTextClick}
              style={aBOUTStyle}
            >
              ABOUT
            </div>
          </Box>
        </Box>
        <Box className="flex flex-col items-start !pt-[34px] !pb-0 !pl-0 !pr-3.5 shrink-0">
          {chevronDown}
        </Box>
        <Box className="w-[44.4px] flex flex-col items-start !pt-[39px] !pb-0 !pl-0 !pr-0.5 box-border shrink-0">
          <div
            className="self-stretch relative font-medium z-[1] cursor-pointer"
            style={wORKStyle}
            onClick={onWORKTextClick}
          >
            WORK
          </div>
        </Box>
        <Box className="flex flex-col items-start !pt-[34px] !pb-0 !pl-0 !pr-[18px] shrink-0">
          {chevronDown}
        </Box>
        <Box className="flex flex-col items-start !pt-[39px] !pb-0 !pl-0 !pr-0 shrink-0">
          <Box className="flex items-start gap-5 mq1825:hidden">
            <div
              className="w-[65.1px] relative font-medium inline-block shrink-0 z-[1]"
              style={sTORIESStyle}
            >
              STORIES
            </div>
            <div
              className="relative font-medium inline-block min-w-[63.3px] cursor-pointer z-[1]"
              onClick={onBLOGTextClick}
              style={bLOGStyle}
            >
              BLOG
            </div>
          </Box>
        </Box>
        <Box className="flex flex-col items-start !pt-[39px] !pb-0 !pl-0 !pr-5 box-border max-w-full shrink-0">
          <div
            className="w-[65.1px] relative font-medium inline-block z-[1]"
            style={cONTACTStyle}
          >
            CONTACT
          </div>
        </Box>
        <Box className="flex min-w-[min(100%,320px)] flex-[1_1_280px] flex-wrap items-center justify-end gap-3 !pt-2 mq1350:basis-full mq1350:!pt-3">
          <Box className="relative h-[58px] min-w-[180px] max-w-[420px] flex-1">
            <img
              className="pointer-events-none absolute left-px top-0 z-[4] h-[19px] w-6"
              alt=""
              src="/Line-9.svg"
            />
            <Box className="absolute inset-0">
              <img
                className="absolute z-[3] h-full w-full max-w-full object-fill"
                alt=""
                src={subtract}
              />
              <Box className="absolute right-3 top-3 z-[4] flex h-[34px] w-[34px] items-center justify-center text-[#026e78]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
                  <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 105.91 15.09 6.471 6.471 0 009.5 15h.79l4.09 4.09L20 18.49 15.5 14zM9.5 14A4.5 4.5 0 1114 9.5 4.5 4.5 0 019.5 14z" />
                </svg>
              </Box>
            </Box>
          </Box>
          <Box className="shrink-0 text-[22px] text-[#fff]">
            <Box className="flex items-center justify-center rounded-sm bg-[#026e78] !px-7 !py-3.5 shadow-sm">
              <Typography
                className="relative z-[3] text-center tracking-wide"
                variant="inherit"
                variantMapping={{ inherit: "b" }}
                sx={{ fontWeight: "700" }}
                style={dONATEStyle}
              >
                DONATE
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
