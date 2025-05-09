import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { TextArea } from '@components/common';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { CreateMoodDto, MoodApi, MoodLevel } from '@api/moodApi';
import { updateLoader } from '@redux/slices/loaderSlice';
import { useFormik } from 'formik';
 import * as Yup from 'yup';

const MoodTrackerModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);

  const dispatch = useDispatch();
  const api = new MoodApi();

  const client_id = useSelector(
    (state: RootState) => state.user_store?.user_info?.user?._id
  );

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
        dispatch(updateLoader(false));
        setIsOpen(false);
      } catch (error) {
        dispatch(updateLoader(false));
        console.error("Mood recording failed:", error);
      }
    },
  });

  useEffect(() => {
    if (!client_id) return;

    const today = new Date().toDateString();
    const localStorageKey = `moodTrackerModalDate_${client_id}`;
    const lastShownDate = localStorage.getItem(localStorageKey);

    if (lastShownDate !== today) {
      setIsOpen(true);
      localStorage.setItem(localStorageKey, today);
    }
  }, [client_id]);

  const handleMoodSelect = (index: number) => {
    setSelectedMood(index);
    form.setFieldValue('level', index);
  };

  const handleSave = () => {
    if (selectedMood !== null) {
      form.handleSubmit();
    } else {
      alert("Please select a mood before saving.");
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl p-6">
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 focus:outline-none cursor-pointer"
        >
          <X className="h-6 w-6" />
        </button>

        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          How are you feeling today?
        </h1>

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
          <h2 className="text-lg font-medium text-gray-700 mb-2">
            Optional Journal Entry
          </h2>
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
            <svg
              className="h-5 w-5 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M7.707 10.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V6h1a2 2 0 012 2v7a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h1v5.586l-1.293-1.293z" />
            </svg>
            Save Mood
          </button>
        </div>
      </div>
    </div>
  );
};

export default MoodTrackerModal;
