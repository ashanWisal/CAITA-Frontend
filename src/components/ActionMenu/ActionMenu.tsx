import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, MenuItem } from "@mui/material";
import { ApproveIcon, RejectIcon, SimpleEyeIcon, ThreeDotIcon } from "@svg";
import contactUsApi from "@api/contactUsApi";
import { toast } from "react-toastify";
import { ROUTE_VIEW_DETAILS } from "@routes/Constants";
import { useQueryClient } from "@tanstack/react-query";

interface ActionMenuProps {
  id: string;
  status?: string;
  onViewDetails?: () => void;
}

const ActionsMenu = ({ id, status, onViewDetails }: ActionMenuProps) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();
  const api = new contactUsApi();
  const queryClient = useQueryClient();

  const handleMenuClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleApprove = async () => {
    try {
      await api.updateRequestStatus(
        id,
        "APPROVED",
        "Request has been approved."
      );
      toast.success("Request approved successfully!");
      handleClose();

      // Invalidate and refetch the requests query
      queryClient.invalidateQueries({ queryKey: ["requestData"] });
    } catch (error) {
      toast.error("Failed to approve request.");
      console.error("Approval error:", error);
    }
  };

  const handleReject = async () => {
    try {
      await api.updateRequestStatus(
        id,
        "REJECTED",
        "Request has been rejected."
      );
      toast.success("Request rejected successfully!");
      handleClose();

      // Invalidate and refetch the requests query
      queryClient.invalidateQueries({ queryKey: ["requestData"] });
    } catch (error) {
      toast.error("Failed to reject request.");
      console.error("Rejection error:", error);
    }
  };

  // Disable approve/reject for already processed requests
  const canTakeAction =
    status?.toUpperCase() === "PENDING" || status?.toUpperCase() === undefined;

  return (
    <div className="flex justify-center items-center p-3">
      <div className="cursor-pointer" onClick={handleMenuClick}>
        <ThreeDotIcon />
      </div>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={{
          "& .MuiPaper-root": {
            backgroundColor: "#FFFFFF",
            borderRadius: "8px",
            padding: "10px",
            boxShadow: "6px 6px 54px 0px #00000014",
          },
        }}
      >
        <MenuItem
          sx={{
            color: "#1F1F1F",
            fontWeight: "400",
            fontSize: "12px",
            display: "flex",
            marginY: "5px",
            gap: "7px",
          }}
          onClick={() => {
            handleClose();
            navigate(`${ROUTE_VIEW_DETAILS}/${id}`);
          }}
        >
          <SimpleEyeIcon />
          View Details
        </MenuItem>

        {canTakeAction && (
          <>
            <MenuItem
              sx={{
                color: "#1F1F1F",
                fontWeight: "400",
                fontSize: "12px",
                display: "flex",
                marginY: "5px",
                gap: "7px",
              }}
              onClick={handleApprove}
            >
              <ApproveIcon />
              Approve
            </MenuItem>

            <MenuItem
              sx={{
                color: "red",
                fontWeight: "400",
                fontSize: "12px",
                display: "flex",
                gap: "7px",
              }}
              onClick={handleReject}
            >
              <RejectIcon />
              Reject
            </MenuItem>
          </>
        )}
      </Menu>
    </div>
  );
};

export default ActionsMenu;
