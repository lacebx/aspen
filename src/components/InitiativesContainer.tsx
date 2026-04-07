import { FunctionComponent } from "react";
import { Box, Typography } from "@mui/material";

export type InitiativesContainerType = {
  className?: string;
};

const InitiativesContainer: FunctionComponent<InitiativesContainerType> = ({
  className = "",
}) => {
  return (
    <Box
      className={`flex max-w-full flex-wrap items-end justify-between gap-8 self-stretch text-left text-[33px] text-neutral-900 font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="box-border flex min-w-0 max-w-[736px] flex-1 flex-col items-start justify-end !pb-2">
        <Box className="flex max-w-full flex-col items-start gap-10 self-stretch">
          <Box className="flex max-w-[648px] flex-col items-start gap-8">
            <Box className="flex items-start !pl-[3px] !pr-[3px]">
              <Box className="box-border flex items-start rounded-[7px] border border-solid border-[#026e78] !py-1.5 !pl-[13px] !pr-[13px]">
                <div className="relative z-[1] inline-block shrink-0">
                  Our Projects
                </div>
              </Box>
            </Box>
            <Typography
              component="h2"
              className="m-0 max-w-full text-balance text-[clamp(2rem,5vw,4.75rem)]"
              sx={{ fontWeight: 500, fontFamily: "'Graphik XCond Trial', sans-serif" }}
            >
              <span>Growth </span>
              <Box component="span" sx={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                &amp;
              </Box>
              <span>
                {" "}
                Impact: Creating Pathways to Independence
              </span>
            </Typography>
          </Box>
          <Box className="box-border flex max-w-full items-start self-stretch text-[31px] leading-snug font-['Neue_Montreal']">
            <p className="m-0 max-w-full flex-1">
              Explore Aspire Rwanda’s hands-on projects that equip communities
              with practical skills, sustainable income opportunities, and the
              confidence to shape their futures.
            </p>
          </Box>
        </Box>
      </Box>
      <Box className="h-[min(420px,50vh)] w-full min-w-[min(100%,674px)] max-w-[674px] flex-1 rounded bg-gradient-to-br from-[#dce8e5] via-[#b8d4cf] to-[#026e78]/40" />
    </Box>
  );
};

export default InitiativesContainer;
