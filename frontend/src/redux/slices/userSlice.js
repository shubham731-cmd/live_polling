import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: localStorage.getItem('userName') || '',
  role: localStorage.getItem('userRole') || 'student',
  isNameSet: localStorage.getItem('userName') ? true : false,
  students: [],
  connectedUsers: 0,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserName: (state, action) => {
      state.name = action.payload;
      state.isNameSet = true;
      localStorage.setItem('userName', action.payload);
    },
    setUserRole: (state, action) => {
      state.role = action.payload;
      localStorage.setItem('userRole', action.payload);
    },
    setStudents: (state, action) => {
      state.students = action.payload;
    },
    setConnectedUsers: (state, action) => {
      state.connectedUsers = action.payload;
    },
    removeStudent: (state, action) => {
      state.students = state.students.filter(
        student => student.id !== action.payload
      );
    },
    clearUserData: (state) => {
      state.name = '';
      state.isNameSet = false;
      localStorage.removeItem('userName');
    },
  },
});

export const {
  setUserName,
  setUserRole,
  setStudents,
  setConnectedUsers,
  removeStudent,
  clearUserData,
} = userSlice.actions;

export default userSlice.reducer;