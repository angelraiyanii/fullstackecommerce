import React, { useState } from "react";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Button from "@mui/material/Button"; // Ensure correct import
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { IoIosTimer } from "react-icons/io";

const ITEM_HEIGHT = 48; // Defined to avoid errors

const DashboardBox = (props) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div
      className="dashboardBox"
      style={{
        backgroundImage: `linear-gradient(to right, ${props.color?.[0]}, ${props.color?.[1]})`,
        border: "1px solid transparent", // Ensuring proper visible border
      }}
    >
      {props.grow ? (
        <span className="chart">
          <TrendingUpIcon />
        </span>
      ) : (
        <span className="chart">
          <TrendingDownIcon />
        </span>
      )}

      <div className="d-flex w-100">
        <div className="col1">
          <h4 className="text-white mb-0">Total Users</h4>
          <span className="text-white">277</span>
        </div>

        <div className="ml-auto">
          {props.icon && <span className="icon">{props.icon}</span>}
        </div>
      </div>

      <div className="d-flex align-items-center bottomEle">
        <h6 className="text-white mb-0 mt-0">Last Month</h6>
        <div className="ml-auto">
          <Button className="ml-auto toggleIcon" onClick={handleClick}>
            <MoreVertIcon />
          </Button>

          <Menu
            id="long-menu"
            MenuListProps={{
              "aria-labelledby": "long-button",
            }}
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            PaperProps={{
              style: {
                maxHeight: ITEM_HEIGHT * 4.5,
                width: "20ch",
              },
            }}
          >
            <MenuItem onClick={handleClose}>
              &nbsp;<IoIosTimer />
              Last Day
            </MenuItem>
            <MenuItem onClick={handleClose}>
              &nbsp;<IoIosTimer />
              Last Week
            </MenuItem>
            <MenuItem onClick={handleClose}>
              &nbsp;<IoIosTimer />
              Last Month
            </MenuItem>
            <MenuItem onClick={handleClose}>
              &nbsp;<IoIosTimer />
              Last Year
            </MenuItem>
          </Menu>
        </div>
      </div>
    </div>
  );
};

export default DashboardBox;
