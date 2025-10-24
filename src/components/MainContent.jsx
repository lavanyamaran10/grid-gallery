import React from "react";
import "./maincontent.css";
import StarIcon from "@mui/icons-material/Star";
const MainContent = () => {
  return (
    <div className="main-container">
      <div className="grid-container">
        <div className="grid-item grid-item1">
          <div className="points">
            <StarIcon className="grid-icon" />
            <p>4.5</p>
          </div>
          <div className="item-text">
            <h3>London</h3>
            <p>Big Ben</p>
          </div>
        </div>
        <div className="grid-item grid-item2">
          <div className="points">
            <StarIcon className="grid-icon" />
            <p>4.5</p>
          </div>
          <div className="item-text">
            <h3>Pisa</h3>
            <p>Pisa Tower</p>
          </div>
        </div>
        <div className="grid-item grid-item3">
          <div className="points">
            <StarIcon className="grid-icon" />
            <p>4.5</p>
          </div>
          <div className="item-text">
            <h3>Paris</h3>
            <p>Eiffel Tower</p>
          </div>
        </div>
        <div className="grid-item grid-item4">
          <div className="points">
            <StarIcon className="grid-icon" />
            <p>4.5</p>
          </div>
          <div className="item-text">
            <h3>Rome</h3>
            <p>Colosseum</p>
          </div>
        </div>
        <div className="grid-item grid-item5">
          <div className="points">
            <StarIcon className="grid-icon" />
            <p>4.5</p>
          </div>
          <div className="item-text">
            <h3>New York</h3>
            <p>Big Ben</p>
          </div>
        </div>
        <div className="grid-item grid-item6">
          <div className="points">
            <StarIcon className="grid-icon" />
            <p>4.5</p>
          </div>
          <div className="item-text">
            <h3>Sydney</h3>
            <p>Sydney Opera House</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
