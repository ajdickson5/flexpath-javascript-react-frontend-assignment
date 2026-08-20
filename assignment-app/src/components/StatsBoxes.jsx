import PropTypes from "prop-types";

StatBoxes.propTypes = {
  usage: PropTypes.shape({
    average: PropTypes.number.isRequired,
    median: PropTypes.number.isRequired,
  }).isRequired,
  screenTime: PropTypes.shape({
    average: PropTypes.number.isRequired,
    median: PropTypes.number.isRequired,
  }).isRequired,
  appCount: PropTypes.shape({
    average: PropTypes.number.isRequired,
    median: PropTypes.number.isRequired,
  }).isRequired,
  age: PropTypes.shape({
    average: PropTypes.number.isRequired,
    median: PropTypes.number.isRequired,
  }).isRequired,
};

export default function StatBoxes({ usage, screenTime, appCount, age }) {
  // Centralizing data array for easy maintenance
  const stats = [
    {
      id: 1,
      label: "App Usage Time (min/day)",
      value: `Average: ${usage.average} Minutes\nMedian: ${usage.median} Minutes`,
    },
    {
      id: 2,
      label: "Screen On Time (hours/day)",
      value: `Average: ${screenTime.average} Hours\nMedian: ${screenTime.median} Hours`,
    },
    {
      id: 3,
      label: "Number of Apps Installed",
      value: `Average: ${appCount.average} Apps\nMedian: ${appCount.median} Apps`,
    },
    {
      id: 4,
      label: "Age",
      value: `Average: ${age.average} years old\nMedian: ${age.median} years old`,
    },
  ];

  return (
    <div className="container py-4">
      {/* 
        row-cols-1: Stacks columns on mobile screens
        row-cols-md-3: Splits into 3 equal-width columns on medium/large screens
        g-4: Standardized spacing gutter between all grid items
      */}
      {/* <p style={{ whiteSpace: "pre-line" }}> */}
      <div className="row row-cols-1 row-cols-md-4 g-4">
        {stats.map((stat) => (
          <div className="col" key={stat.id}>
            {/* h-100 forces all 3 cards to remain exactly the same height */}
            <div className="card h-100 w-85 shadow-sm border-light-subtle rounded-3 p-2">
              <div className="card-body p-4">
                {/* Statistic Label */}
                <b className="card-subtitle mb-2 text-uppercase text-muted fw-semibold small tracking-wider">
                  {stat.label}
                </b>

                {/* Value Container */}
                <div className="d-flex justify-content-between align-items-baseline mt-3">
                  <b className="card-title mb-0 fw-bold text-dark">
                    {stat.value}
                  </b>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* </p> */}
    </div>
  );
}

