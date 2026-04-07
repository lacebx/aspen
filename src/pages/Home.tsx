import { FunctionComponent } from "react";
import { Box, Typography } from "@mui/material";
import Header from "../components/Header";
import FrameComponent11111111 from "../components/FrameComponent11111111";
import FrameComponent111111111 from "../components/FrameComponent111111111";
import FrameComponent1111111111 from "../components/FrameComponent1111111111";
import InitiativesContainer from "../components/InitiativesContainer";
import InitiativePromo from "../components/InitiativePromo";
import FrameComponent11111111111 from "../components/FrameComponent11111111111";
import FrameComponent111111111111 from "../components/FrameComponent111111111111";
import FrameComponent1111111111111 from "../components/FrameComponent1111111111111";
import FrameComponent11111111111111 from "../components/FrameComponent11111111111111";
import FrameComponent111111111111111 from "../components/FrameComponent111111111111111";
import FrameComponent1111111111111111 from "../components/FrameComponent1111111111111111";
import SocialLinks from "../components/SocialLinks";

const Home: FunctionComponent = () => {
  return (
    <Box className="relative flex w-full flex-col items-end gap-11 overflow-x-hidden bg-[#f3f4f2] text-left text-[25px] leading-[normal] tracking-[normal] text-[#0c4a52] font-['Neue_Montreal']">
      <Box
        className="pointer-events-none absolute left-0 right-0 top-[123px] h-[min(808px,75vh)] bg-gradient-to-b from-[#c8ddd9] via-[#e3ebe8] to-[#f3f4f2]"
        aria-hidden
      />
      <Header />
      <FrameComponent11111111 />
      <FrameComponent111111111 />
      <FrameComponent1111111111 />
      <Box className="box-border flex w-full items-start justify-center !px-[max(1rem,min(127px,6vw))] !pb-[57px] !pt-0 max-w-full">
        <Box className="flex w-full max-w-[1632px] flex-col items-start gap-8">
          <InitiativesContainer />
          <InitiativePromo />
        </Box>
      </Box>
      <Box className="box-border flex w-full items-start justify-center !px-[max(1rem,min(115px,6vw))] !pb-16 !pt-0 max-w-full">
        <Box className="flex w-full max-w-[1632px] flex-col items-start gap-8">
          <Box className="h-[280px] w-full max-w-[674px] rounded bg-gradient-to-br from-[#026e78] to-[#34c759] shadow-md mq925:h-[220px]" />
          <Box className="flex flex-col items-start gap-2.5 max-w-full">
            <div className="relative inline-block max-w-full font-medium text-[#0c4a52]">{`TVET Sponsorship & Skills Development`}</div>
            <Box className="flex max-w-full items-start !pt-0 !pb-0 !pl-0.5 !pr-0 text-4xl text-neutral-900 font-['Graphik_XCond_Trial']">
              <Typography
                className="relative inline-block max-w-[690px] text-balance"
                variant="inherit"
                variantMapping={{ inherit: "b" }}
                sx={{ fontWeight: "700" }}
              >
                Supporting youth from underprivileged families to access <br />
                technical training and build pathways to meaningful <br />
                employment opportunities.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <FrameComponent11111111111 />
      <FrameComponent111111111111 />
      <FrameComponent1111111111111 />
      <FrameComponent11111111111111 />
      <FrameComponent111111111111111 />
      <FrameComponent1111111111111111 />
      <SocialLinks />
      <div className="relative text-[22px] font-semibold font-['Graphik_XCond_Trial'] text-[#000] hidden min-w-[115px] whitespace-nowrap z-[14]">
        SEARCH HERE ...
      </div>
    </Box>
  );
};

export default Home;
