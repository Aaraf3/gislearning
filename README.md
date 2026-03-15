# GIS Learning Hub

A comprehensive, modern educational website dedicated to **Geographic Information Systems (GIS) and Remote Sensing**. This platform serves as a complete learning and data hub for students, researchers, and GIS professionals.

## Features

### 📊 **GIS Data Hub**
- Global and country shapefiles
- Administrative boundaries (Admin 0-3)
- Rivers, roads, land cover, elevation, and DEM datasets
- Interactive dataset preview and metadata
- Easy download options

### 📚 **Learn GIS**
Structured modules for B.A. and M.Sc. students:
- GIS Fundamentals
- Raster vs Vector Data
- Coordinate Systems and Projections
- Spatial Analysis
- Overlay Analysis
- DEM Analysis and Terrain Modeling

### 🛰️ **Remote Sensing**
- Satellite database (Landsat, Sentinel, MODIS)
- Sensor types and specifications
- Remote sensing indices (NDVI, NDWI, NDBI)
- Applications and use cases

### 🔧 **Software Tutorials**
Step-by-step guides for:
- **ArcGIS** - Spatial analysis, mapping, geoprocessing
- **QGIS** - Free and open source GIS workflows
- **Google Earth Engine** - Cloud-based geospatial analysis

### 💻 **Programming for GIS**
- Python basics for GIS
- GeoPandas, GDAL, and Rasterio
- Google Earth Engine JavaScript
- Interactive mapping libraries

### 🗺️ **GIS Projects & Case Studies**
Real-world projects including:
- Flood Risk Modeling
- Land Use and Land Cover Change Detection
- NDVI Vegetation Analysis
- Urban Growth Analysis
- Watershed Delineation

### 🛠️ **Interactive Tools**
- Coordinate Converter
- Projection Converter
- NDVI Calculator
- GeoJSON Viewer
- Distance Calculator

### 👥 **Community Forum**
- Q&A discussion space
- Project sharing
- Best practices exchange
- Problem solving collaboration

## Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Lucide React Icons
- **Maps**: Leaflet (for future interactive mapping)
- **State Management**: Zustand

## Color Scheme

- **Primary**: Dark Blue (#001F3F)
- **Secondary**: Green (#2D7A2D)
- **Accent**: Orange (#FF6B35)
- **Background**: Light (#F5F5F5)

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Install Node.js** (if not already installed):
   Download from [nodejs.org](https://nodejs.org/)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout
│   ├── data-hub/          # GIS Data Hub
│   ├── learn-gis/         # Learning modules
│   ├── remote-sensing/    # Remote sensing content
│   ├── software-tutorials/# Software guides
│   ├── programming/       # Programming section
│   ├── projects/          # Case studies
│   ├── tools/             # Interactive tools
│   └── community/         # Community forum
├── components/            # Reusable components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── data/                  # Content and data files
│   └── content.ts         # Datasets, modules, resources
├── styles/                # Global styles
│   └── globals.css
└── lib/                   # Utility functions

public/                    # Static assets
```

## Features to Implement

### Upcoming Enhancements
- [ ] Interactive map viewer with Leaflet/Mapbox
- [ ] User authentication and profiles
- [ ] Dataset download tracking
- [ ] Tutorial video integration
- [ ] GIS software comparison tool
- [ ] Satellite band reference database
- [ ] Code editor for Python/JavaScript scripts
- [ ] Project collaboration tools
- [ ] Search functionality across all content
- [ ] Dark mode theme
- [ ] Mobile optimization

## Content Resources

### Data Sources
- Natural Earth Data
- USGS Earth Explorer
- Copernicus Programme
- NASA DAAC
- OpenStreetMap

### Datasets Included
- Global country boundaries
- Administrative divisions (Admin 0-3)
- River networks
- Road networks
- Land cover classifications (CORINE)
- Digital Elevation Models (SRTM)
- Climate data (WorldClim)
- Nighttime lights (DMSP-OLS)
- Population density grids

## Learning Modules

1. **GIS Fundamentals** - Beginner (4 hours)
2. **Raster vs Vector Data** - Beginner (3 hours)
3. **Coordinate Systems** - Intermediate (5 hours)
4. **Spatial Analysis** - Intermediate (6 hours)
5. **Overlay Analysis** - Intermediate (4 hours)
6. **DEM Analysis** - Advanced (6 hours)

## Software Tutorials

### QGIS
- Basic mapping and layer management
- Georeferencing historical maps
- Vector data digitization

### ArcGIS
- Spatial joins and analysis
- Raster processing
- Publishing web maps

### Google Earth Engine
- NDVI calculation over time
- Large-scale satellite analysis
- Custom indices computation

## Interactive Tools

- **Coordinate Converter**: Convert between different coordinate formats
- **Projection Converter**: Transform coordinates between projections
- **NDVI Calculator**: Calculate vegetation indices
- **Distance Calculator**: Haversine distance calculation
- **Buffer Calculator**: Calculate buffer areas
- **GeoJSON Viewer**: Visualize vector data

## Real-World Projects

1. **Flood Risk Modeling** - Workflow: DEM → Flow paths → Flood extent → Risk assessment
2. **LULC Change Detection** - Time series classification and change analysis
3. **NDVI Analysis** - Vegetation monitoring and seasonal trends
4. **Urban Growth** - Multi-temporal analysis of urban expansion
5. **Watershed Delineation** - Hydrological analysis workflow

## Community Features

- Discussion forums by topic (QGIS, ArcGIS, Remote Sensing, etc.)
- Q&A section with voting system
- Project showcase gallery
- Resource sharing
- Best practices documentation
- Troubleshooting guides

## Styling Classes

Custom CSS classes provided in `/src/styles/globals.css`:

```css
.btn-primary           /* Blue primary button */
.btn-secondary         /* Green secondary button */
.btn-outline           /* Outlined button */
.card                  /* Standard card component */
.card-hover            /* Card with hover effects */
.section-title         /* Large section heading */
.dataset-card          /* Dataset-specific card */
.code-block            /* Styled code block */
.search-bar            /* Search input field */
.gradient-gis          /* GIS gradient background */
```

## Contributing

Guidelines for contributing:

1. Follow the existing code structure
2. Use TypeScript for type safety
3. Add proper JSDoc comments
4. Test components thoroughly
5. Update documentation as needed

## License

This project is open source and available for educational purposes.

## Support

For issues and questions:
- Check the Community Forum
- Review documentation
- Contact: info@gishub.com

## Roadmap

**Version 1.0** (Current)
- Core website structure
- Essential GIS content
- Basic tools and calculators

**Version 1.1** (Planned)
- Interactive mapping
- User profiles
- Enhanced search

**Version 1.2** (Planned)
- Video tutorials
- Code execution environment
- Project collaboration

---

**GIS Learning Hub** - Empowering GIS Education Worldwide 🌍
