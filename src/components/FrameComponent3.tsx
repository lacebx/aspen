import { FunctionComponent } from "react";
import { Box, Typography } from "@mui/material";

export type FrameComponent3Type = {
  className?: string;
};

const statClass =
  "flex min-h-[140px] min-w-0 flex-col justify-end gap-3 rounded-sm border border-white/40 bg-white/5 p-6 mq925:p-5";

const FrameComponent3: FunctionComponent<FrameComponent3Type> = ({
  className = "",
}) => {
  return (
    <Box
      className={`box-border flex max-w-full flex-col gap-10 self-stretch bg-[#026e78] !px-[max(1rem,min(161px,8vw))] !py-12 text-left text-[#fff] font-['Graphik_XCond_Trial'] mq925:!py-9 mq925:!pl-5 mq925:!pr-5 ${className}`}
    >
      <Box className="flex max-w-[min(754px,100%)] flex-col gap-6">
        <Box className="inline-flex w-fit items-center rounded-[7px] border border-solid border-[#34c759] !px-7 !py-1.5 text-[33px]">
          Our Impact
        </Box>
        <Typography
          component="h2"
          className="max-w-full text-balance text-[clamp(2rem,4vw,4.375rem)] font-medium leading-[1.15]"
          sx={{ fontFamily: "inherit", fontWeight: 500, color: "#fff" }}
        >
          Building Brighter Futures Through Educational Opportunities.
        </Typography>
      </Box>

      <Box className="grid w-full max-w-full grid-cols-1 gap-6 mq925:grid-cols-2 xl:grid-cols-3">
        <Box className={statClass}>
          <Typography
            component="p"
            className="text-[clamp(3rem,8vw,5rem)] font-semibold leading-none text-[#34c759]"
            sx={{ fontFamily: "inherit" }}
          >
            90+
          </Typography>
          <Typography
            component="p"
            className="text-lg font-bold leading-snug mq925:text-base"
            sx={{ fontFamily: "inherit", color: "#fff" }}
          >
            NURSERY PUPILS ENROLLED
          </Typography>
        </Box>
        <Box className={statClass}>
          <Typography
            component="p"
            className="text-[clamp(3rem,8vw,5rem)] font-semibold leading-none text-[#34c759]"
            sx={{ fontFamily: "inherit" }}
          >
            100+
          </Typography>
          <Typography
            component="p"
            className="text-lg font-bold leading-snug mq925:text-base"
            sx={{ fontFamily: "inherit", color: "#fff" }}
          >
            YOUTH SUPPORTED THROUGH TVET
          </Typography>
        </Box>
        <Box className={statClass}>
          <Typography
            component="p"
            className="text-[clamp(3rem,8vw,5rem)] font-semibold leading-none text-[#34c759]"
            sx={{ fontFamily: "inherit" }}
          >
            95%
          </Typography>
          <Typography
            component="p"
            className="text-lg font-bold leading-snug mq925:text-base"
            sx={{ fontFamily: "inherit", color: "#fff" }}
          >
            GRADUATE EMPLOYMENT RATE (PROGRAM ALUMNI)
          </Typography>
        </Box>
        <Box className={statClass}>
          <Typography
            component="p"
            className="text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-none text-[#34c759]"
            sx={{ fontFamily: "inherit" }}
          >
            3 – 5
          </Typography>
          <Typography
            component="p"
            className="text-lg font-bold leading-snug mq925:text-base"
            sx={{ fontFamily: "inherit", color: "#fff" }}
          >
            AGE RANGE OF NURSERY CHILDREN (YEARS)
          </Typography>
        </Box>
        <Box className={statClass}>
          <Typography
            component="p"
            className="text-[clamp(3rem,8vw,5rem)] font-semibold leading-none text-[#34c759]"
            sx={{ fontFamily: "inherit" }}
          >
            02
          </Typography>
          <Typography
            component="p"
            className="text-lg font-bold leading-snug mq925:text-base"
            sx={{ fontFamily: "inherit", color: "#fff" }}
          >
            DAILY MEALS PER CHILD AT NURSERY
          </Typography>
        </Box>
        <Box className={statClass}>
          <Typography
            component="p"
            className="text-[clamp(3rem,8vw,5rem)] font-semibold leading-none text-[#34c759]"
            sx={{ fontFamily: "inherit" }}
          >
            12+
          </Typography>
          <Typography
            component="p"
            className="text-lg font-bold leading-snug mq925:text-base"
            sx={{ fontFamily: "inherit", color: "#fff" }}
          >
            TVET TRADES &amp; SKILLS PATHWAYS SUPPORTED
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent3;
