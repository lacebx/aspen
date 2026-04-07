import { FunctionComponent } from "react";
import { Box } from "@mui/material";
import FrameComponent1111 from "./FrameComponent1111";

export type FrameComponent11111111111Type = {
  className?: string;
};

const FrameComponent11111111111: FunctionComponent<
  FrameComponent11111111111Type
> = ({ className = "" }) => {
  return (
    <Box
      className={`self-stretch flex items-start !pt-0 !pb-[17px] !pl-0 !pr-0 box-border max-w-full text-left text-[33px] text-[#fff] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="flex max-w-full flex-1 flex-col items-start gap-16 bg-[#026e78] box-border !px-[max(1rem,min(164px,8vw))] !py-16 mq925:!px-5 mq925:!py-12">
        <Box className="w-[1926px] h-[823px] relative bg-[#026e78] hidden max-w-full shrink-0" />
        <Box className="flex w-full max-w-[885px] shrink-0 flex-col items-start gap-8">
          <Box className="z-[1] inline-flex items-start rounded-[7px] border border-solid border-[#2da058] !px-2 !py-1.5">
            <div className="relative z-[2] inline-block shrink-0 whitespace-nowrap">
              Key Insights
            </div>
          </Box>
          <h2 className="m-0 max-w-full text-balance text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[1.15]">
            The Heart of Aspire Rwanda: <br />
            Qualities Driving Change and Impact
          </h2>
        </Box>
        <Box className="flex max-w-full w-full shrink-0 flex-col items-stretch gap-10 self-stretch">
          <FrameComponent1111
            empoweringYouthAndChildren="Empowering Youth and Children"
            weEquipYoungPeopleWithSkills={`We equip young people with skills & opportunities to create change.`}
            creatingChangeThatLasts="Creating Change That Lasts"
            everyProgramFocusesOnDelivering="Every program focuses on delivering measurable, sustainable results."
          />
          <FrameComponent1111
            frameBoxPadding="1px 4px 7px"
            frameIconWidth="88px"
            youthProgramsPadding="9px 7px 0px 0px"
            empoweringYouthAndChildren="Programs That Leave No One Behind"
            empoweringYouthAndWidth="404px"
            weEquipYoungPeopleWithSkills={`Initiatives reach vulnerable & marginalized groups, ensuring support.`}
            frameBoxMinWidth="520px"
            frameBoxPadding1="35px 33px 34px 35px"
            frameBoxMinWidth1="427px"
            creatingChangeThatLasts="Solutions Built with Communities at the Core"
            creatingChangeThatWidth="500px"
            everyProgramFocusesOnDelivering="We work to design initiatives that are relevant to address challenges."
            everyProgramFocusesAlignSelf="unset"
            everyProgramFocusesWidth="657px"
            everyProgramFocusesDisplay="inline-block"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default FrameComponent11111111111;
