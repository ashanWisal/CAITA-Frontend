import { Button } from "@components/common";
import { CircleIcon, LimitExceedIcon } from "@svg";

interface LimitExceedModelProps {
  isOpen: boolean;

  onClose: () => void;
}

const LimitexceedModel = ({ isOpen, onClose }: LimitExceedModelProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <form>
        <div
          className="bg-white p-8 pt-2 rounded-2xl w-[565px] max-w-full"
          onClick={(e) => e?.stopPropagation()}
        >
          <div>
            <div className="flex justify-center py-3">
              <LimitExceedIcon />
            </div>
            <p className="text-center text-[24px] text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222]">
              Limit Exceed
            </p>
            <p className="text-center py-4">
              You have already added all your practitioners. If you need to add
              more, you must purchase additional slots.
            </p>
          </div>

          <div className="flex space-x-2 justify-center">
            <Button className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]">
              Add More
            </Button>
            <Button
              className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-[10px] hover:bg-[#c1c1c2]"
              onClick={onClose}
            >
              No
            </Button>
          </div>
          <div className="flex gap-2 items-center pt-3">
            <CircleIcon />
            <p className="text-[12px] text-[#3C2998]">
              Each additional practitioner unlocks 20 more client accounts for
              your practice
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default LimitexceedModel;
