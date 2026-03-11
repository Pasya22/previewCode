import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface INavbarState {
  showNavbar: boolean;
}
const initialState: INavbarState = {
  showNavbar: true,
};

const NavbarSlice = createSlice({
  name: 'NavbarSlice',
  initialState,
  reducers: {
    setShowNavbar: (state, action: PayloadAction<boolean>) => {
      state.showNavbar = action.payload;
    },
  },
});

export const { setShowNavbar } = NavbarSlice.actions;

export default NavbarSlice.reducer;
