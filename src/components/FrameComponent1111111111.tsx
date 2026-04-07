import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type FrameComponent1111111111Type = {
  className?: string;
};

const FrameComponent1111111111: FunctionComponent<
  FrameComponent1111111111Type
> = ({ className = "" }) => {
  return (
    <Box
      className={`box-border max-w-full self-stretch !pb-8 !pl-0 !pr-0 !pt-0 text-left text-[33px] text-[#fff] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="box-border flex max-w-full flex-1 flex-wrap items-stretch justify-between gap-10 bg-[#026e78] !px-[max(1rem,min(166px,6vw))] !py-16 mq925:!px-5 mq925:!py-12">
        <Box className="flex min-w-[min(100%,320px)] max-w-full flex-1 flex-col justify-end gap-6">
          <Box className="inline-flex w-fit items-center rounded-[7px] border border-solid border-[#34c759] !px-3 !py-1.5 text-[33px]">
            Locations
          </Box>
          <Box className="h-[200px] max-h-[40vw] w-full max-w-[635px] overflow-hidden rounded bg-gradient-to-br from-[#0a5f6c] to-[#34c759]/40 mq925:max-h-[220px]" />
        </Box>
        <Box className="flex min-w-[min(100%,621px)] max-w-full flex-1 flex-col gap-8 text-justify">
          <h2 className="m-0 max-w-full text-balance text-[clamp(2rem,5vw,5rem)] font-medium leading-[1.15]">
            Planting Lasting Change <br className="hidden mq925:inline" />
            Where It Matters Most
          </h2>
          <Box className="flex max-w-full flex-col gap-4 text-left text-[22px] font-['Neue_Montreal']">
            <Box className="flex max-w-full flex-wrap items-start justify-between gap-4 border-b border-white/25 !pb-4">
              <Box className="flex items-start gap-4">
                <Box className="mt-1.5 h-[22px] w-[22px] shrink-0 rounded-full bg-[#e21111]" />
                <span className="font-medium">GISOZI</span>
              </Box>
              <Box className="shrink-0 !pt-1">
                <img
                  className="h-5 w-5 object-cover"
                  alt=""
                  src="/Subtract2.svg"
                />
              </Box>
            </Box>
            <p className="m-0 max-w-full leading-snug">
              Vocational and business skills training, supported by on-site
              childcare, helping women and youth build pathways to
              self-reliance.
            </p>
            <Box className="flex flex-col gap-4 text-[40px] font-['Graphik_XCond_Trial']">
              <Box className="h-px w-full bg-white/30" />
              <Box className="flex max-w-full flex-wrap items-start justify-between gap-4">
                <Box className="flex items-start gap-4">
                  <Box className="mt-1.5 h-[22px] w-[22px] shrink-0 rounded-full bg-[#e21111]" />
                  <span className="font-medium">KINYINYA</span>
                </Box>
                <span className="text-[#34c759]">+</span>
              </Box>
              <Box className="h-px w-full bg-white/30" />
              <Box className="flex max-w-full flex-wrap items-start justify-between gap-4">
                <Box className="flex items-start gap-4">
                  <Box className="mt-1.5 h-[22px] w-[22px] shrink-0 rounded-full bg-[#e21111]" />
                  <span className="font-medium">RUTUNGA</span>
                </Box>
                <span className="text-[#34c759]">+</span>
              </Box>
            </Box>
            <Box className="h-px w-full bg-white/30" />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent1111111111;
