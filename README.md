# Gauge Chart using Recharts

A highly customizable and beautifully animated Gauge Chart component built with [React](https://react.dev/) and [Recharts](https://recharts.org/). This project demonstrates how to extend Recharts' core components (`PieChart`, `Pie`) by injecting custom SVG elements to construct an interactive gauge with a dynamic needle.

## ✨ Features

- **Built on Recharts**: Leverages Recharts' robust `PieChart` ecosystem.
- **Custom Animated Needle**: Features a beautifully modeled custom SVG needle, complete with:
  - A gentle start-up oscillation animation.
  - Linear gradients and drop shadows for realistic depth and styling.
- **Responsive Design**: Uses `ResponsiveContainer` to seamlessly fit into any parent layout constraints.
- **Custom Styling**: Segments and the needle are colored and styled for maximum visual appeal.
- **Zero Config Properties**: Easy to use interface, simply pass a `needleAngle` prop to display the gauge value.

## 🚀 Getting Started

### Prerequisites

You need Node.js and a package manager (like `npm` or `yarn`) installed.

### Installation

1. Clone or download the repository.
2. Install the dependencies:
```bash
npm install
```

### Running the Development Server

Start the Vite development server to see the Gauge Chart in action:

```bash
npm run dev
```

Then, open http://localhost:5173 to view it in the browser.

## 🛠️ Usage

Use the `<GuageChart />` component in your React application. You can control the position of the needle via the `needleAngle` prop (e.g., passing `150` for an angle of 150 degrees).

```tsx
import React from 'react';
import { GuageChart } from './GuageChart';

function App() {
  return (
    <div style={{ width: '400px', height: '300px' }}>
      {/* Configure the needle angle (0 to 180 typically) */}
      <GuageChart needleAngle={150} />
    </div>
  );
}

export default App;
```

## 📂 Project Structure

- `src/GuageChart.tsx`: Core Gauge Chart logic, including the Recharts `PieChart` setup and the custom SVG `Needle` implementation.
- `src/App.tsx`: Main application entry that demonstrates how to implement the `<GuageChart />`.
- `src/App.css` / `src/GuageChart.module.css`: Vanilla CSS for styling layout elements and container constraints.

## 🧰 Tech Stack

- **React 19** 
- **Recharts** (Custom `PieChart` shapes)
- **Vite** (Build Tool)
- **TypeScript** (Type Safety)
