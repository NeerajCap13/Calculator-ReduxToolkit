import { configureStore } from "@reduxjs/toolkit";
import calculatorReducer from "../Features/Calculator/calculatorSlice"

export const store = configureStore({
  reducer : {
    calculator : calculatorReducer
  }
})
