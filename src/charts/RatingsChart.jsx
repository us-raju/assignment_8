import React from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const RatingsChart = ({ product }) => {
  const ratings = product.ratings;
  return (
    <div className="my_container">
      <div className="mx-5 md:mx-0 md:ml-10 pb-10 mt-10 border-b-2 border-[#C3C4C5] mb-10">
        <h3 className="text-2xl font-semibold text-[#001931] mb-6">Ratings</h3>
        <div className="w-full h-[256px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[...ratings].reverse()} layout="vertical">
              <XAxis type="number"></XAxis>
              <Bar dataKey="count" fill="#FF8811"></Bar>
              <YAxis type="category" dataKey="name"></YAxis>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="mx-5 md:mx-0 md:ml-10">
        <h3 className="text-2xl font-semibold text-[#001931] mb-6">
          Description
        </h3>
            <p className="text-[20px] text-[#627382]">{product.description}</p>
      </div>
    </div>
  );
};

export default RatingsChart;
