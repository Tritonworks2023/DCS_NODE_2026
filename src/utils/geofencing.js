const communityManagementModel = require("../model/community_management.model");
const geoFencing = async (lat, lng, community_id) => {
  const LAT = lat;
  const LNG = lng;

  const getGeoFencing = await communityManagementModel.findOne({
    _id: community_id,
  });

  if (!getGeoFencing?.geofencing.length) {
    // need to remove after map key fixed
    return true;
  }

  const MEASUREMENT = getGeoFencing?.geofencing;

  console.log("Checking geofencing for LAT, LNG:", LAT, LNG);

  if (MEASUREMENT && MEASUREMENT.points && MEASUREMENT.points.length > 0) {
    const { points } = MEASUREMENT;
    const point = { lat: LAT, lng: LNG };
    const bufferDistance = 200; // Adjust buffer as needed

    const isInside = isPointInPolygon(point, points, bufferDistance);
    console.log("Inside Polygon:", isInside);

    if (!isInside) {
      console.log("❌ You are away from the location (polygon check)");
      return isInside;
    } else {
      return isInside;
    }
  }
  //  else {
  //   let isWithinBounds = isWithinRadius(LAT, LNG);
  //   if (!isWithinBounds) {
  //     console.log("❌ You are away from the location (radius check)");
  //     return isWithinBounds;
  //   }
  // }
};

function isPointInPolygon(point, polygon, buffer) {
  const x = point.lat,
    y = point.lng;
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].lat,
      yi = polygon[i].lng;
    const xj = polygon[j].lat,
      yj = polygon[j].lng;

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }

  if (inside) return true;

  // Check buffer distance
  for (let i = 0; i < polygon.length - 1; i++) {
    const start = polygon[i];
    const end = polygon[i + 1];
    const d = distanceToSegment(point, start, end);
    console.log(d, "==============d");
    if (d <= buffer) return true;
  }

  return false;
}

function isWithinRadius(lat, lng, brlat, brlng, radius = 150) {
  const earthRadius = 6371000; // meters
  const latRad = (lat * Math.PI) / 180;
  const lngRad = (lng * Math.PI) / 180;
  const brlatRad = (brlat * Math.PI) / 180;
  const brlngRad = (brlng * Math.PI) / 180;

  const dLat = brlatRad - latRad;
  const dLng = brlngRad - lngRad;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(latRad) *
      Math.cos(brlatRad) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = earthRadius * c;

  return distance <= radius;
}

function distanceToSegment(point, start, end) {
  const x0 = point.lat,
    y0 = point.lng;
  const x1 = start.lat,
    y1 = start.lng;
  const x2 = end.lat,
    y2 = end.lng;

  const A = x0 - x1;
  const B = y0 - y1;
  const C = x2 - x1;
  const D = y2 - y1;

  const dot = A * C + B * D;
  const len_sq = C * C + D * D;
  let param = -1;
  if (len_sq !== 0) param = dot / len_sq;

  let xx, yy;

  if (param < 0) {
    xx = x1;
    yy = y1;
  } else if (param > 1) {
    xx = x2;
    yy = y2;
  } else {
    xx = x1 + param * C;
    yy = y1 + param * D;
  }

  return haversineDistance(x0, y0, xx, yy);
}

function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth radius in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // distance in meters
}

module.exports = { geoFencing };
