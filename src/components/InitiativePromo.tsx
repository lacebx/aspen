import { FunctionComponent } from "react";
import { Box, Typography } from "@mui/material";

export type InitiativePromoType = {
  className?: string;
};

const InitiativePromo: FunctionComponent<InitiativePromoType> = ({
  className = "",
}) => {
  return (
    <Box
      className={`self-stretch flex items-start justify-between gap-5 max-w-full text-left text-[40px] text-[#fff] font-['Graphik_XCond_Trial'] ${className}`}
    >
      <Box className="w-[330px] flex flex-col items-start !pt-[27px] !pb-0 !pl-0 !pr-0 box-border max-w-full">
        <Box className="self-stretch flex items-start !pt-[27px] !pb-[27px] !pl-[78px] !pr-[78px] relative isolate">
          <div className="w-[133px] relative font-medium inline-block whitespace-nowrap z-[1] shrink-0">
            Read More
          </div>
          <Box className="h-full w-full absolute !!m-[0 important] top-[0px] right-[0px] bottom-[0px] left-[0px] shrink-0">
            <img
              className="absolute h-full w-full top-[0px] right-[0px] bottom-[0px] left-[0px] max-w-full overflow-hidden max-h-full"
              alt=""
              src="/Subtract2.svg"
            />
            <img
              className="absolute top-[51px] left-[247px] w-[35px] h-[14.7px] z-[1]"
              alt=""
              src="/Arrow-35.svg"
            />
          </Box>
        </Box>
      </Box>
      <Box className="flex flex-col items-start gap-2.5 max-w-full text-[25px] text-[#026e78] font-['Neue_Montreal']">
        <div className="relative inline-block max-w-full">{`Childcare & Early Learning Support`}</div>
        <Box className="self-stretch flex items-start !pt-0 !pb-0 !pl-0.5 !pr-0 text-4xl text-[#000] font-['Graphik_XCond_Trial']">
          <Typography
            className="h-[129px] w-[678px] relative inline-block"
            variant="inherit"
            variantMapping={{ inherit: "b" }}
            sx={{ fontWeight: "700" }}
          >
            Providing a safe, nurturing space where children learn <br />
            and grow allowing mothers to fully participate in training <br />
            and work opportunities.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default InitiativePromo;
