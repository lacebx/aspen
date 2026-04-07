import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box } from "@mui/material";

export type PostDetailsType = {
  className?: string;
  rectangle177?: string;
  empoweringYouthThroughSkills?: string;

  /** Style props */
  postDetailsPadding?: CSSProperties["padding"];
  arrowIconTop?: CSSProperties["top"];
  arrowIconLeft?: CSSProperties["left"];
};

const PostDetails: FunctionComponent<PostDetailsType> = ({
  className = "",
  postDetailsPadding,
  rectangle177,
  empoweringYouthThroughSkills,
  arrowIconTop,
  arrowIconLeft,
}) => {
  const postDetailsStyle: CSSProperties = useMemo(() => {
    return {
      padding: postDetailsPadding,
    };
  }, [postDetailsPadding]);

  const arrowIconStyle: CSSProperties = useMemo(() => {
    return {
      top: arrowIconTop,
      left: arrowIconLeft,
    };
  }, [arrowIconTop, arrowIconLeft]);

  return (
    <Box
      className={`self-stretch flex items-end gap-[25px] max-w-full text-left text-[28px] text-[#026e78] font-['Graphik_XCond_Trial'] mq1350:flex-wrap ${className}`}
      style={postDetailsStyle}
    >
      <Box className="flex flex-col items-start justify-end !pt-0 !pb-0.5 !pl-0 !pr-0 box-border max-w-full mq1350:flex-1 mq925:min-w-full">
        <img
          className="self-stretch flex-1 relative rounded-[5px] max-w-full overflow-hidden max-h-full object-cover mq1350:self-stretch mq1350:w-full"
          alt=""
          src={rectangle177}
        />
      </Box>
      <Box className="flex-1 flex flex-col items-start gap-1 min-w-[500px] max-w-full mq925:min-w-full">
        <Box className="flex items-start !pt-0 !pb-0 !pl-[3px] !pr-[3px]">
          <div className="w-[126px] relative inline-block whitespace-nowrap mq450:text-[22px]">
            17th April 2026
          </div>
        </Box>
        <Box className="self-stretch h-[186px] relative text-[52px] text-[#000]">
          <div className="absolute top-[0px] left-[0px] font-medium inline-block w-full h-full mq450:text-[31px] mq925:text-[42px]">
            {empoweringYouthThroughSkills}
          </div>
          <img
            className="absolute top-[156px] left-[381px] w-[100px] h-[14.7px] z-[1]"
            alt=""
            src="/Arrow-38.svg"
            style={arrowIconStyle}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default PostDetails;
