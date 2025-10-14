# Real Estate Dashboard

A modern React-based real estate dashboard that allows users to browse, filter, and view detailed information about property listings. The application features interactive property cards, filtering capabilities, price charts, and an integrated map view.

## Features

- **Property Listings**: Browse through a collection of real estate properties
- **Advanced Filtering**: Filter properties by title search and minimum bedroom count
- **Price Sorting**: Sort properties by price (ascending/descending)
- **Interactive Property Cards**: Click on any property to view detailed information
- **Price Charts**: Visual representation of property price trends
- **Interactive Map**: View property locations on an interactive map
- **Responsive Design**: Works seamlessly across desktop and mobile devices

## How to Run the Project

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd real-estate-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── FilterBar.jsx   # Property filtering interface
│   ├── PriceChart.jsx  # Price visualization component
│   ├── PropertyCard.jsx # Individual property display
│   └── PropertyMap.jsx # Interactive map component
├── data/
│   └── properties.js   # Sample property data
├── pages/              # Main application pages
│   ├── PropertiesList.jsx # Property listing page
│   └── PropertyDetails.jsx # Individual property details
└── App.js              # Main application component
```

## Technologies Used

- **React 19.2.0** - Frontend framework
- **React Router DOM** - Client-side routing
- **Chart.js & React-ChartJS-2** - Data visualization
- **Leaflet & React-Leaflet** - Interactive maps
- **CSS3** - Styling and responsive design

## Development Notes

### Completion Time
This project was completed in approximately **2-3 hours** of focused development time, including:
- Initial setup and project structure
- Component development and styling
- Feature implementation (filtering, sorting, routing)
- Testing and refinement

### Satisfaction Rating: 8/10

I'm quite satisfied with this submission. The application successfully demonstrates:
- Clean, modular React architecture
- Responsive design principles
- Interactive user experience
- Proper component separation and reusability

### Approach & Trade-offs

**Approach:**
- Started with a component-first design philosophy
- Used functional components with React hooks for state management
- Implemented client-side routing for seamless navigation
- Focused on creating a clean, intuitive user interface

**Trade-offs Made:**
- Used static data instead of a backend API for simplicity
- Implemented basic filtering rather than complex search algorithms
- Chose Chart.js over more advanced visualization libraries for faster implementation
- Used inline styles in some components for rapid prototyping

### Future Improvements

If given more time, I would implement:

1. **Backend Integration**
   - RESTful API for property data
   - User authentication and favorites
   - Real-time property updates

2. **Enhanced Features**
   - Advanced search with multiple criteria
   - Property comparison functionality
   - User reviews and ratings
   - Property image galleries