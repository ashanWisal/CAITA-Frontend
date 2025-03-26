
import Switch from "@mui/material/Switch";

const label = { inputProps: { "aria-label": "Switch demo" } };

const Toggle = () => {
  return (
    <div>
         <div>
             <Switch
                {...label}
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked ": {
                    color: "#fff",
                  },
                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "#3C2998",
                  },
                  "& .MuiSwitch-switchBase:hover": {
                    backgroundColor: "transparent !important",
                  },
                  "& .MuiSwitch-switchBase.Mui-checked:hover": {
                    backgroundColor: "transparent !important ",
                  },
                }}
              />
             </div>
    </div>
  )
}

export default Toggle
