import type { Place } from './api/Place'; // specified for typescript
import { useState } from 'react';
import Map from "./components/Map";
import LocationSearch from "./components/LocationSearch";

function App() {
  const [place, setPlace] = useState<Place | null>(null); //use generic to allow for Place OR null values
  return <div className="h-screen w-screen grid grid-cols-12">
    <div className="col-span-3 p-2">
      <LocationSearch onPlaceClick={(p) => setPlace(p)}/> 
    </div>
    <div className="col-span-9 h-full">
      <Map place={place} />
    </div>
  </div>
}

export default App;