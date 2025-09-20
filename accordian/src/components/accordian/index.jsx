// single accordian
//multiple accordian
import "./styles.css";
import data from "./data";

import React, { useState } from "react";

function Accordian() {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setenableMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);
  function handleSingleSelection(getCurrentId) {
    setSelected(getCurrentId === selected ? null : getCurrentId);
  }
  function handleMultiSelection(getCurrentId) {
let copyMultiple = [...multiple];
  const findIndexOfCurrentId = copyMultiple.indexOf(getCurrentId);
    if (findIndexOfCurrentId === -1) {
    copyMultiple.push(getCurrentId);
  } else {
    copyMultiple.splice(findIndexOfCurrentId, 1);
  }

  setMultiple(copyMultiple);
  }
  console.log(selected,multiple)
   
  return (
    <div className="wrapper">
      <button onClick={() => setenableMultiSelection(!enableMultiSelection)}>
        Enable MultiSelection
      </button>
      <div className="accordian">
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="items" key={dataItem.id}>
              <div
                onClick={()=>
                  enableMultiSelection
                    ? handleMultiSelection(dataItem.id)
                    : handleSingleSelection(dataItem.id)
                }
                className="title"
              >
                <h3>{dataItem.question}</h3>
              </div>
              { enableMultiSelection ? multiple.indexOf(dataItem.id) !==-1 &&
              <div className="content"> {dataItem.answer}</div>:
              selected=== dataItem.id && <div className="content">{dataItem.answer} </div>}
            </div>
          ))
        ) : (
          <p>No data found</p>
        )}
      </div>
    </div>
  );
}

export default Accordian;
