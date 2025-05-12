import  { useState } from 'react';
import { TextArea } from '@components/common';
import { useDispatch } from 'react-redux';
import { CreateMoodDto, MoodApi, MoodLevel } from '@api/moodApi';
import { updateLoader } from '@redux/slices/loaderSlice';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

const MoodTrackerCard = () => {
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const api = new MoodApi();

  const moods = [
    { emoji: "😢", label: "Awful" },
    { emoji: "😔", label: "Poor" },
    { emoji: "😐", label: "Okay" },
    { emoji: "🙂", label: "Good" },
    { emoji: "😃", label: "Great" },
  ];

  const form = useFormik<CreateMoodDto>({
    initialValues: {
      level: MoodLevel.OKAY,
      journalEntry: '',
      recordDate: new Date(),
    },
    validationSchema: Yup.object({
      journalEntry: Yup.string().optional(),
    }),
    onSubmit: async (values) => {
      try {
        dispatch(updateLoader(true));
        await api.recordMood(values);
        toast.success("Mood saved successfully!"); 
        dispatch(updateLoader(false));
        navigate('/mood-history');
        form.resetForm();
      } catch (error) {
        console.log("Mood recording failed:", error);
        dispatch(updateLoader(false));
        toast.error("Mood submission failed. Please try again."); 
      }
    },
  });

  const handleMoodSelect = (index: number) => {
    setSelectedMood(index);
    form.setFieldValue('level', index);
  };

  const handleSave = () => {
    if (selectedMood !== null) {
      form.handleSubmit();
    } else {
      toast.error("Please select a mood before saving.");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Mood Tracker</h2>

       <div className="grid grid-cols-5 gap-4 mb-6">
        {moods.map((mood, index) => (
          <button
            key={index}
            onClick={() => handleMoodSelect(index)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border transition 
              ${selectedMood === index
                ? "bg-gradient-to-r from-purple-600 to-red-500 text-white shadow-lg"
                : "bg-white hover:bg-gray-50 text-gray-700 border-gray-200"
              }`}
          >
            <span className="text-4xl mb-2">{mood.emoji}</span>
            <span className="text-sm font-medium truncate">{mood.label}</span>
          </button>
        ))}
      </div>

       <div className="mb-6">
        <h2 className="text-lg font-medium text-gray-700 mb-2">Optional Journal Entry</h2>
        <TextArea
          name="journalEntry"
          value={form.values.journalEntry}
          onChange={form.handleChange}
          className="w-full p-3 border rounded-lg resize-none h-32 focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Write about your day..."
        />
      </div>

       <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="bg-gradient-to-r from-purple-600 to-red-500 text-white 
            px-6 py-3 rounded-lg flex items-center 
            transition transform hover:scale-105 focus:outline-none 
            focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 cursor-pointer"
        >
          Save Mood
        </button>
      </div>
    </div>
  );
};

export default MoodTrackerCard;



