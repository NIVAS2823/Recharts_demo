// src/App.jsx

import React from 'react';
import { 
  BarChart, Bar, PieChart, Pie, LineChart, Line, Cell, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import {
  studentDemographics,
  feeCollection,
  monthlyAttendance,
  studentPerformance,
  classResults,
} from './data';
import './App.css'; // We'll use the same CSS from before

// Recharts Bar Chart for Student Demographics
const MyResponsiveBar = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <BarChart
      data={data}
      margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="class" angle={-45} textAnchor="end" height={80} />
      <YAxis label={{ value: 'Number of Students', angle: -90, position: 'insideLeft' }} />
      <Tooltip />
      <Legend wrapperStyle={{ top: 0, left: 0 }} />
      <Bar dataKey="Male" stackId="a" fill="#8884d8" />
      <Bar dataKey="Female" stackId="a" fill="#82ca9d" />
      <Bar dataKey="Other" stackId="a" fill="#ffc658" />
    </BarChart>
  </ResponsiveContainer>
);

// Recharts Pie Chart for Fee Collection
const COLORS = ['#82ca9d', '#ffc658', '#ff7300'];
const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const MyResponsivePie = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <PieChart>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={150}
        fill="#8884d8"
        labelLine={false}
        label={renderCustomizedLabel}
        animationDuration={500}
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
);

// Recharts Line Chart for Monthly Attendance
const MyResponsiveLine = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <LineChart
      data={data}
      margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis label={{ value: 'Attendance (%)', angle: -90, position: 'insideLeft' }} />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="Grade 9" stroke="#8884d8" />
      <Line type="monotone" dataKey="Grade 10" stroke="#82ca9d" />
      <Line type="monotone" dataKey="Grade 11" stroke="#ffc658" />
    </LineChart>
  </ResponsiveContainer>
);

// Recharts Grouped Bar Chart for Student Performance
const MyStudentPerformanceBar = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <BarChart
      data={data}
      margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="subject" angle={-45} textAnchor="end" height={80} />
      <YAxis label={{ value: 'Score', angle: -90, position: 'insideLeft' }} />
      <Tooltip />
      <Legend />
      <Bar dataKey="Student A" fill="#8884d8" />
      <Bar dataKey="Student B" fill="#82ca9d" />
      <Bar dataKey="Student C" fill="#ffc658" />
    </BarChart>
  </ResponsiveContainer>
);

// Recharts Grouped Bar Chart for Class-wise Results
const MyGroupedBar = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <BarChart
      data={data}
      margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="class" angle={-45} textAnchor="end" height={80} />
      <YAxis label={{ value: 'Score', angle: -90, position: 'insideLeft' }} />
      <Tooltip />
      <Legend />
      <Bar dataKey="Average Score" fill="#8884d8" />
      <Bar dataKey="Highest Score" fill="#82ca9d" />
      <Bar dataKey="Lowest Score" fill="#ffc658" />
    </BarChart>
  </ResponsiveContainer>
);


function App() {
  return (
    <div className="App">
      <h1>Recharts Demo</h1>

      <div className="chart-container">
        <h2>Student Demographics by Class</h2>
        <div>
          <MyResponsiveBar data={studentDemographics} />
        </div>
      </div>
      <div className="chart-container">
        <h2>Fee Collection Status</h2>
        <div>
          <MyResponsivePie data={feeCollection} />
        </div>
      </div>
      <div className="chart-container">
        <h2>Monthly Attendance Trend</h2>
        <div>
          <MyResponsiveLine data={monthlyAttendance} />
        </div>
      </div>
      <div className="chart-container">
        <h2>Student Performance Comparison</h2>
        <div>
          <MyStudentPerformanceBar data={studentPerformance} />
        </div>
      </div>
      <div className="chart-container">
        <h2>Class-wise Results Comparison</h2>
        <div>
          <MyGroupedBar data={classResults} />
        </div>
      </div>
    </div>
  );
}

export default App;