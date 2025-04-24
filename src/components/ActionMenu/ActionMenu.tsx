import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Menu, MenuItem } from '@mui/material';
import { ApproveIcon,  RejectIcon,  SimpleEyeIcon,  ThreeDotIcon } from '@svg';

interface ActionMenuProps {
  id: string;
  status?: string; 
   onViewDetails: () => void;
  // setDeletedToiletId: (id: string) => void;
}

const ActionsMenu = ({ id   , status }: ActionMenuProps) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const navigate = useNavigate();

  const handleMenuClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  function onViewDetails() {
    throw new Error('Function not implemented.');
  }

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
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{
          '& .MuiPaper-root': {
            backgroundColor: '#FFFFFF',
            borderRadius: '8px',
            padding: '10px',
            boxShadow: '6px 6px 54px 0px #00000014',
          },
        }}
      >
        <MenuItem
          sx={{
            color: '#1F1F1F',
            fontWeight: '400',
            fontSize: '12px',
            display: 'flex',
            marginY: '5px',
            gap: '7px',
          }}
          onClick={() => {
            handleClose();
            navigate(`/view-details/${id}`);
          }}
        > 
          <SimpleEyeIcon />
          View Details
        </MenuItem>

       {status === "All Good" &&<MenuItem
          sx={{
            color: '#1F1F1F',
            fontWeight: '400',
            fontSize: '12px',
            display: 'flex',
            marginY: '5px',
            gap: '7px',
          }}
          onClick={() => {
            handleClose();
            onViewDetails();
          }}
        >
    <SimpleEyeIcon />
     View Details
        </MenuItem>
}

        <MenuItem
          sx={{
            color: '#1F1F1F',
            fontWeight: '400',
            fontSize: '12px',
            display: 'flex',
            marginY: '5px',
            gap: '7px',
          }}
          onClick={() => {
            handleClose();
          }}
        >
          <ApproveIcon />
          Approve
        </MenuItem>

        <MenuItem
          sx={{
            color: 'red',
            fontWeight: '400',
            fontSize: '12px',
            display: 'flex',
            gap: '7px',
          }}
          onClick={() => {
            handleClose();
            // setDeletedToiletId(id);
          }}
        >
          <RejectIcon />
          Reject
        </MenuItem>
      </Menu>
    </div>
  );
};

export default ActionsMenu;
