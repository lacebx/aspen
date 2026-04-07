import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type DonationActionType = {
  className?: string;
};

const DonationAction: FunctionComponent<DonationActionType> = ({
  className = "",
}) => {
  return (
    <Box
      className={`self-stretch flex items-start !pt-0 !pb-[27px] !pl-[168px] !pr-[133px] box-border max-w-full text-left text-[33px] text-[#000] font-['Graphik_XCond_Trial'] mq925:!pl-[42px] mq925:!pr-[33px] mq925:box-border mq1350:!pl-[84px] mq1350:!pr-[66px] mq1350:box-border ${className}`}
    >
      <Box className="flex-1 flex items-start gap-[133px] max-w-full mq925:gap-[33px] mq1350:gap-[66px] mq450:gap-[17px] mq1850:flex-wrap">
        <Box className="flex flex-col items-start !pt-0 !pb-0 !pl-0 !pr-[31px]">
          <Box className="h-[55px] rounded-[7px] border-[#2da058] border-solid border-[1px] box-border flex items-start !pt-1.5 !pb-[5px] !pl-[35px] !pr-[31px]">
            <Box className="h-[55px] w-[141px] relative rounded-[7px] border-[#2da058] border-solid border-[1px] box-border hidden shrink-0" />
            <div className="w-[73px] relative inline-block z-[1] shrink-0">{`Donate `}</div>
          </Box>
        </Box>
        <Box className="w-[621px] flex flex-col items-start !pt-[3px] !pb-0 !pl-0 !pr-0 box-border max-w-full text-[50px]">
          <Box className="self-stretch flex flex-col items-start gap-[41px] max-w-full mq925:gap-5">
            <div className="self-stretch h-[180px] relative font-semibold inline-block mq925:text-[40px] mq450:text-3xl">
              Help Give Every Child a Strong, Safe, and Hopeful Start Through
              Early Education.
            </div>
            <Box className="w-[547px] flex items-start !pt-0 !pb-8 !pl-0 !pr-0 box-border max-w-full text-[22px] font-['Neue_Montreal']">
              <div className="flex-1 relative inline-block max-w-full mq450:text-lg">
                Your donation supports a safe space, daily care, and quality
                learning for children from underprivileged backgrounds, giving
                them the foundation they need to grow and thrive.
              </div>
            </Box>
            <Box className="w-[266px] flex items-start !pt-0 !pb-[47px] !pl-0 !pr-0 box-border text-[31px] text-[#fff]">
              <Box className="flex-1 bg-[#026e78] flex items-start !pt-3 !pb-[9px] !pl-10 !pr-10 gap-[29px]">
                <Box className="h-[58px] w-[266px] relative bg-[#026e78] hidden shrink-0" />
                <Box className="h-[37px] flex flex-col items-start !pt-[17px] !pb-0 !pl-0 !pr-0 box-border w-[37px] shrink-0">
                  <img
                    className="w-[37px] h-[22.1px] relative z-[1]"
                    alt=""
                    src="/Arrow-35.svg"
                  />
                </Box>
                <div className="w-[82px] relative font-semibold inline-block z-[1] shrink-0 mq925:text-[25px] mq450:text-[19px]">
                  DONATE
                </div>
              </Box>
            </Box>
            <Box className="w-[547px] flex flex-col items-start gap-[13px] max-w-full text-[19px] font-['Neue_Montreal']">
              <div className="self-stretch relative">
                Early Childhood Education (ECE)
              </div>
              <Box className="self-stretch h-px relative border-[#000] border-solid border-t-[1px] box-border [transform:_rotate(0.1deg)]" />
              <div className="self-stretch relative">{`Childcare `}</div>
              <Box className="self-stretch h-px relative border-[#000] border-solid border-t-[1px] box-border [transform:_rotate(0.1deg)]" />
              <div className="self-stretch relative">Community Development</div>
              <Box className="self-stretch h-px relative border-[#000] border-solid border-t-[1px] box-border [transform:_rotate(0.1deg)]" />
            </Box>
          </Box>
        </Box>
        <img
          className="w-[562px] relative max-h-full object-cover max-w-full"
          alt=""
          src="/Rectangle-215@2x.png"
        />
      </Box>
    </Box>
  );
};

export default DonationAction;
