import { createSlice, current } from "@reduxjs/toolkit";

const initialState = {
  current: "0",
  previous: null,
  overwrite: false,
  operator: null,
};

function operation(a, b, op) {
  const x = Number(a);
  const y = Number(b);
  if (!isFinite(x) || !isFinite(y)) return;

  switch (op) {
    case "+":
      return x + y;
    case "-":
      return x - y;
    case "*":
      return x * y;
    case "/":
      if (y === 0) return "Error";
      else return x / y;
    default:
      return current;
  }
}

export const calculatorSlice = createSlice({
  name: "Calculator",
  initialState,
  reducers: {
    clear: () => initialState,
    addDigit: (state, action) => {
      if (state.overwrite) {
        state.current = action.payload;
        state.overwrite = false;
        return;
      }
      if (state.current === "0") state.current = action.payload;
      else state.current += action.payload;
    },
    chooseOperator: (state, action) => {
      if (state.previous !== null) {
        state.current = operation(
          state.previous,
          state.current,
          state.operator,
        );
      }
      state.operator = action.payload;
      state.previous = state.current;
      state.current = "";
      state.overwrite = true;
    },
    evaluate: (state) => {
      if (!state.current || !state.previous) return;

      state.current = operation(state.previous, state.current, state.operator);
      state.previous = null;
      state.operator = null;
      state.overwrite = true;
    },
    deleteDigit : (state) =>{
      if(state.overwrite){
        state.current = '0'
        state.overwrite = false
        return
      }
      if(state.current.length === 1) {
        state.current = '0'
      }else{
        state.current = state.current.slice(0,-1)
      }
    }
  },
});

export const { addDigit, clear, chooseOperator ,evaluate,deleteDigit} = calculatorSlice.actions;

export default calculatorSlice.reducer;
