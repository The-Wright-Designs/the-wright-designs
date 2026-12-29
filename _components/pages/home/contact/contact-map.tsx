"use client";

import { GoogleMap, useLoadScript } from "@react-google-maps/api";
import classNames from "classnames";
import { useCallback, useRef } from "react";

interface Props {
  cssClasses?: string;
}

const libraries: "marker"[] = ["marker"];
const center = { lat: -34.073712234443335, lng: 23.362552963650543 };

const ContactMap = ({ cssClasses }: Props) => {
  const mapRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.marker.AdvancedMarkerElement | null>(
    null,
  );

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    libraries,
  });

  const onMapLoad = useCallback((map: google.maps.Map) => {
    try {
      mapRef.current = map;
      if (
        window.google &&
        window.google.maps &&
        window.google.maps.marker &&
        window.google.maps.marker.AdvancedMarkerElement
      ) {
        markerRef.current = new google.maps.marker.AdvancedMarkerElement({
          map,
          position: center,
          title: "The Wright Designs",
        });
      }
    } catch (error) {
      console.error("Error loading map:", error);
    }
  }, []);

  const onUnmount = useCallback(() => {
    try {
      if (markerRef.current) {
        markerRef.current.map = null;
        markerRef.current = null;
      }
      mapRef.current = null;
    } catch (error) {
      console.error("Error unmounting map:", error);
    }
  }, []);

  if (loadError)
    return (
      <div
        className={classNames(
          "border rounded-xl bg-white border-black grid place-items-center py-16 w-full h-full",
          cssClasses,
        )}
      >
        <p className="text-[30px] font-light text-black">
          Error loading map...
        </p>
      </div>
    );
  if (!isLoaded || !window.google || !window.google.maps)
    return (
      <div
        className={classNames(
          "border rounded-xl bg-white border-black grid place-items-center py-16 w-full h-full",
          cssClasses,
        )}
      >
        <p className="text-[30px] font-light text-black">Map loading...</p>
      </div>
    );
  return (
    <GoogleMap
      zoom={15}
      center={center}
      mapContainerClassName={cssClasses}
      onLoad={onMapLoad}
      onUnmount={onUnmount}
      options={{
        gestureHandling: "cooperative",
        mapId: "698d62123be3d858eceeb3f1",
      }}
    />
  );
};

export default ContactMap;
