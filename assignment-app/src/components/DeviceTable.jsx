import React from "react";

const DeviceTable = ({ data }) => {

  if (!data || data.length === 0) {
    return (
      <div
        style={{
          padding: "20px",
          textAlign: "center",
          color: "#666",
          fontStyle: "italic",
        }}
      >
        No device records available.
      </div>
    );
  }

  const keys = Object.keys(data[0]);
  return (
    <table border="1" style={{ borderCollapse: "collapse", textAlign: "left" }}>
      <thead>
        <tr>
          {/* 1. Use the key name for the header */}
          {keys.map((key) => (
            <th
              key={key}
              style={{ padding: "10px", backgroundColor: "#f2f2f2" }}
            >
              {key}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {/* 2. Map through the data array received directly from props */}
        
        {data.map((record, index) => (
          <tr
            key={record["User ID"]}
            style={{ 
              borderBottom: `1px solid #dee2e6"`, 
              backgroundColor: index % 2 === 0 ? "#dee2e6" : "#f2f2f2"
            }}
          >
            <td style={{ padding: "12px", fontSize: "14px" }}>
              {record["User ID"]}
            </td>
            <td>
              {record["Device Model"]}
            </td>
            <td style={{ padding: "12px", fontSize: "14px" }}>
              {record["Operating System"]}
            </td>
            <td style={{ padding: "12px", fontSize: "14px" }}>
              {record["App Usage Time (min/day)"]} min/day
            </td>
            <td style={{ padding: "12px", fontSize: "14px" }}>
              {record["Screen On Time (hours/day)"]} hrs/day
            </td>
            <td style={{ padding: "12px", fontSize: "14px" }}>
              {record["Battery Drain (mAh/day)"]} mAh/day
            </td>
            <td style={{ padding: "12px", fontSize: "14px" }}>
              {record["Number of Apps Installed"]}
            </td>
            <td style={{ padding: "12px", fontSize: "14px" }}>
              {record["Data Usage (MB/day)"]} MB/day
            </td>
            <td style={{ padding: "12px", fontSize: "14px" }}>
              {record["Age"]}
            </td>
            <td style={{ padding: "12px", fontSize: "14px" }}>
               {record["Gender"]}
            </td>
            <td style={{ padding: "12px", fontSize: "14px" }}>
               {record["User Behavior Class"]}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

};

export default DeviceTable;
