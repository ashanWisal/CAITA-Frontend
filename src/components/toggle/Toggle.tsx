import Switch from "@mui/material/Switch";
interface ToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}
const Toggle = ({
  checked = false,
  onChange,
  disabled = false,
}: ToggleProps) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(event.target.checked);
    }
  };
  return (
    <div>
      <Switch
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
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
  );
};

export default Toggle;
