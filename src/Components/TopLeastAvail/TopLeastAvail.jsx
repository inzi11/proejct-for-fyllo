import React from 'react'
import { BarChart, Bar, XAxis , YAxis , Tooltip , CartesianGrid , ResponsiveContainer } from 'recharts';
import "./TopLeastAvail.css"

function TopLeastAvail({data , title}) {

const groupedByProduct = Object.values(
  data.reduce((acc, curr) => {
    const product = curr.product;
    const availability = parseFloat(curr.availability_in_mt_) || 0;

    if (!acc[product]) {
      acc[product] = { product, totalAvailability: 0 };
    }

    acc[product].totalAvailability += availability;

    return acc;
  }, {})
    );
    
    const leastFive = groupedByProduct
  .sort((a, b) => a.totalAvailability - b.totalAvailability) 
  .slice(0, 5); 


console.log(groupedByProduct);

  return (
      <div style={{ width: "100%", height: 400 , padding:"20px"}} className="bar-chart">
          
        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
        {title}
          </h2>
          
      <ResponsiveContainer>
        <BarChart
          data={leastFive}
          margin={{ top: 15, right: 15, left: 15, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="product" />
          <YAxis />
          <Tooltip />
                  <Bar
                      dataKey="totalAvailability"
                      fill="#82ca9d"
                      radius={[10, 10, 0, 0]}
                       name="Total Availability (MT)"
                        barSize={50}
                  />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default TopLeastAvail
