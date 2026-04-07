import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box } from "@mui/material";

export type BlogsBottomType = {
  className?: string;
  moreBlogs?: string;

  /** Style props */
  blogsBottomWidth?: CSSProperties["width"];
  blogsBottomFlex?: CSSProperties["flex"];
  blogsBottomMinWidth?: CSSProperties["minWidth"];
  arrowIconTop?: CSSProperties["top"];
};

const BlogsBottom: FunctionComponent<BlogsBottomType> = ({
  className = "",
  blogsBottomWidth,
  blogsBottomFlex,
  blogsBottomMinWidth,
  moreBlogs,
  arrowIconTop,
}) => {
  const blogsBottomStyle: CSSProperties = useMemo(() => {
    return {
      width: blogsBottomWidth,
      flex: blogsBottomFlex,
      minWidth: blogsBottomMinWidth,
    };
  }, [blogsBottomWidth, blogsBottomFlex, blogsBottomMinWidth]);

  const arrowIconStyle: CSSProperties = useMemo(() => {
    return {
      top: arrowIconTop,
    };
  }, [arrowIconTop]);

  return (
    <Box
      className={`h-[65px] w-[254px] relative text-left text-[29px] text-[#fff] font-['Graphik_XCond_Trial'] ${className}`}
      style={blogsBottomStyle}
    >
      <div className="absolute top-[17px] left-[60px] font-medium whitespace-nowrap z-[1]">
        {moreBlogs}
      </div>
      <Box className="absolute top-[0px] left-[0px] w-full h-full">
        <img
          className="absolute top-[0px] left-[0px] w-full h-full"
          alt=""
          src="/Subtract.svg"
        />
        <img
          className="absolute top-[33px] left-[190px] w-[27px] h-[14.7px] z-[1]"
          alt=""
          src="/Arrow-35.svg"
          style={arrowIconStyle}
        />
        <Box className="absolute top-[0px] left-[0px] bg-[#34c759] w-[42px] h-[25px] z-[1]" />
      </Box>
    </Box>
  );
};

export default BlogsBottom;
