import faker from 'faker';

// utils
import { mockImgCover } from '../utils/mockImages';

// ----------------------------------------------------------------------
// GymInsight - Mock Workout Tips Data
// Used only for UI display (no backend dependency)
// ----------------------------------------------------------------------

const WORKOUT_TITLES = [
  'Beginner Full Body Workout Plan',
  'How to Start Weight Training Safely',
  'Best Cardio Exercises for Fat Loss',
  'Simple Morning Stretching Routine',
  'Common Gym Mistakes Beginners Make',
  'How Often Should You Go to the Gym?',
  'Healthy Pre-Workout Meals',
  'Importance of Rest Days in Training',
  'Basic Chest Workout for Beginners',
  'Leg Day Exercises You Should Know',
  'How to Improve Gym Consistency',
  'Simple Home Workout When You Miss Gym',
  'Beginner Guide to Protein Intake',
  'How to Warm Up Before Lifting',
  'Gym Etiquette Every Beginner Should Follow',
  'How to Avoid Injuries During Workouts',
  'Beginner Shoulder Workout Routine',
  'Tips to Stay Motivated for Fitness',
  'Understanding Reps and Sets',
  'Basic Back Workout for Beginners'
];

const posts = [...Array(WORKOUT_TITLES.length)].map((_, index) => ({
  id: faker.datatype.uuid(),
  cover: mockImgCover(index + 1),
  title: WORKOUT_TITLES[index],
  createdAt: faker.date.past(),
  trainer: faker.name.firstName()
}));

export default posts;
