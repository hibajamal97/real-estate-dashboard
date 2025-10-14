import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// إصلاح أيقونات الخريطة
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// دالة لعرض خريطة العقارات
function PropertyMap({ properties, selectedProperty }) {
  // إحداثيات وهمية للمواقع (يمكن استبدالها بإحداثيات حقيقية)
  const getLocationCoordinates = (location) => {
    const coordinates = {
      'Downtown': [40.7128, -74.0060], // نيويورك
      'Suburbs': [40.7589, -73.9851],  // مانهاتن
      'Beachside': [40.6892, -74.0445] // جزيرة الحرية
    };
    return coordinates[location] || [40.7128, -74.0060];
  };

  // إعدادات الخريطة
  const mapCenter = selectedProperty 
    ? getLocationCoordinates(selectedProperty.location)
    : [40.7128, -74.0060]; // مركز افتراضي

  return (
    <div style={{ margin: '20px 0', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h3>🗺️ موقع العقار</h3>
      <div style={{ height: '400px', width: '100%' }}>
        <MapContainer
          center={mapCenter}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
        >
          {/* طبقة الخريطة */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* عرض جميع العقارات على الخريطة */}
          {properties.map((property) => {
            const coordinates = getLocationCoordinates(property.location);
            const isSelected = selectedProperty && selectedProperty.id === property.id;
            
            return (
              <Marker 
                key={property.id} 
                position={coordinates}
                opacity={isSelected ? 1 : 0.7}
              >
                <Popup>
                  <div>
                    <h4>{property.title}</h4>
                    <p><strong>السعر:</strong> ${property.price.toLocaleString()}</p>
                    <p><strong>غرف النوم:</strong> {property.bedrooms}</p>
                    <p><strong>الموقع:</strong> {property.location}</p>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
      
      {/* معلومات إضافية */}
      <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
        <p>💡 انقر على أي علامة لرؤية تفاصيل العقار</p>
        {selectedProperty && (
          <p><strong>العقار المحدد:</strong> {selectedProperty.title} - {selectedProperty.location}</p>
        )}
      </div>
    </div>
  );
}

export default PropertyMap;
