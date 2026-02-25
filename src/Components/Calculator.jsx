import React from "react";
import "./../Styles/calculator.css";
import { useDispatch, useSelector } from "react-redux";
import {
  addDigit,
  chooseOperator,
  clear,
  deleteDigit,
  evaluate,
} from "../Features/Calculator/calculatorSlice";

const Calculator = () => {
  const { current, previous, operator } = useSelector((s) => s.calculator);
  const dispatch = useDispatch();
  return (
    <div className="calc">
      <div className="container">
        <div className="display">
          {operator ? `${previous}${operator}${current}` : `${current}`}
        </div>
        <div className="buttons">
          <div className="box1">
            <button onClick={() => dispatch(clear())} className="calBtn">
              AC
            </button>
            <button onClick={() => dispatch(deleteDigit())} className="calBtn">
              DEL
            </button>
            <button
              onClick={() => dispatch(chooseOperator("/"))}
              className="calBtn"
            >
              /
            </button>
            <button onClick={() => dispatch(addDigit("7"))} className="calBtn">
              7
            </button>
            <button onClick={() => dispatch(addDigit("8"))} className="calBtn">
              8
            </button>
            <button onClick={() => dispatch(addDigit("9"))} className="calBtn">
              9
            </button>
            <button onClick={() => dispatch(addDigit("4"))} className="calBtn">
              4
            </button>
            <button onClick={() => dispatch(addDigit("5"))} className="calBtn">
              5
            </button>
            <button onClick={() => dispatch(addDigit("6"))} className="calBtn">
              6
            </button>
            <button onClick={() => dispatch(addDigit("1"))} className="calBtn">
              1
            </button>
            <button onClick={() => dispatch(addDigit("2"))} className="calBtn">
              2
            </button>
            <button onClick={() => dispatch(addDigit("3"))} className="calBtn">
              3
            </button>
            <button onClick={() => dispatch(addDigit("0"))} className="calBtn">
              0
            </button>
            <button onClick={() => dispatch(addDigit("00"))} className="calBtn">
              00
            </button>
            <button onClick={() => dispatch(addDigit("."))} className="calBtn">.</button>
          </div>
          <div className="box2">
            <button
              onClick={() => dispatch(chooseOperator("*"))}
              className="calBtn"
            >
              *
            </button>
            <button
              onClick={() => dispatch(chooseOperator("-"))}
              className="calBtn"
            >
              -
            </button>
            <button
              onClick={() => dispatch(chooseOperator("+"))}
              className="calBtn"
              style={{ height: "110px" }}
            >
              +
            </button>
            <button
              onClick={() => dispatch(evaluate())}
              className="calBtn"
              style={{ height: "110px" }}
            >
              =
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
