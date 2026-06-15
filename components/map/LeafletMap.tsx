import { forwardRef, useImperativeHandle, useMemo, useRef } from "react";
import { View } from "react-native";
import { WebView } from "react-native-webview";

export type MapMarker = {
  id: string | number;
  lat: number;
  lng: number;
  label?: string;
  type?: "user" | "driver" | "fuel" | "destination" | "default" | "passenger" | "pwd" | "fleet";
  color?: string;
  highlighted?: boolean;
};

export type MapRoute = {
  lat: number;
  lng: number;
}[];

type LeafletMapProps = {
  center: { lat: number; lng: number };
  zoom?: number;
  markers?: MapMarker[];
  route?: MapRoute;
  assistanceMode?: boolean;
  userMarkerStyle?: "commuter" | "driver";
  onMarkerPress?: (id: string | number) => void;
  className?: string;
};

export type LeafletMapHandle = {
  zoomIn: () => void;
  zoomOut: () => void;
  recenter: (nextCenter?: { lat: number; lng: number }, nextZoom?: number) => void;
  fitToContent: () => void;
};

function buildMapHtml(
  center: { lat: number; lng: number },
  zoom: number,
  markers: MapMarker[],
  route: MapRoute,
  assistanceMode: boolean,
  userMarkerStyle: "commuter" | "driver",
) {
  const payload = JSON.stringify({ center, zoom, markers, route, assistanceMode, userMarkerStyle });

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    html, body, #map { margin:0; padding:0; height:100%; width:100%; background:#1a1c1c; }
    .leaflet-container { background:#1a1c1c; font-family: Inter, sans-serif; }
    .leaflet-div-icon { background: transparent !important; border: none !important; }
    .marker-user {
      background:#ffc107; width:18px; height:18px; border-radius:50%; border:3px solid #fff;
      box-shadow:0 0 12px rgba(255,193,7,.8);
      animation:pulseUser 1.5s infinite;
    }
    .marker-user-driver {
      background:#e53935; width:18px; height:18px; border-radius:50%; border:3px solid #fff;
      box-shadow:0 0 12px rgba(229,57,53,.85);
      animation:pulseUserDriver 1.5s infinite;
    }
    @keyframes pulseUser { 0%,100%{ box-shadow:0 0 0 0 rgba(255,193,7,.8);} 50%{ box-shadow:0 0 0 12px rgba(255,193,7,0);} }
    @keyframes pulseUserDriver { 0%,100%{ box-shadow:0 0 0 0 rgba(229,57,53,.85);} 50%{ box-shadow:0 0 0 12px rgba(229,57,53,0);} }
    .marker-passenger { background:#90caf9; width:12px; height:12px; border-radius:50%; border:2px solid #fff; box-shadow:0 0 6px rgba(144,202,249,.7); }
    .marker-pwd { background:#ffc107; width:16px; height:16px; border-radius:50%; border:2px solid #fff; box-shadow:0 0 14px rgba(255,193,7,.95); animation: pulsePwd 1.5s infinite; }
    @keyframes pulsePwd { 0%,100%{ box-shadow:0 0 0 0 rgba(255,193,7,.8);} 50%{ box-shadow:0 0 0 10px rgba(255,193,7,0);} }
    .marker-driver-wrap { display:flex; flex-direction:column; align-items:center; }
    .marker-driver-label { background:rgba(26,28,28,.92); color:#fff; font-size:9px; font-weight:700; padding:2px 6px; border-radius:6px; border:1px solid rgba(255,255,255,.15); margin-bottom:3px; white-space:nowrap; }
    .marker-driver {
      display:flex; align-items:center; justify-content:center;
      width:28px; height:28px; background:#15183d; border-radius:50%;
      border:2px solid #ff6b35; box-shadow:0 0 10px rgba(255,107,53,.75);
    }
    .marker-driver svg { display:block; }
    .marker-fuel { background:#2a2d2d; color:#fff; font-size:10px; font-weight:700; padding:4px 8px; border-radius:10px; white-space:nowrap; border:1px solid rgba(255,255,255,.2); }
    .marker-fuel-highlight { background:#ff6b35; color:#fff; font-size:10px; font-weight:700; padding:4px 8px; border-radius:10px; white-space:nowrap; border:1px solid rgba(255,255,255,.35); box-shadow:0 0 10px rgba(255,107,53,.6); }
    .marker-fuel-wrap { display:flex; flex-direction:column; align-items:center; }
    .marker-fuel-icon {
      display:flex; align-items:center; justify-content:center;
      width:30px; height:30px; background:#15183d; border-radius:50%;
      border:2px solid #ff6b35; margin-bottom:3px;
      box-shadow:0 0 8px rgba(255,107,53,.5);
    }
    .marker-fuel-icon.highlight { border-color:#ffc107; box-shadow:0 0 12px rgba(255,193,7,.75); }
    .marker-fleet { display:flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:50%; border:2px solid #fff; box-shadow:0 0 8px rgba(76,175,80,.6); }
    .marker-fleet-delayed { display:flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:50%; border:2px solid #fff; box-shadow:0 0 8px rgba(255,107,53,.7); }
    .marker-destination { background:#c1c3f2; width:14px; height:14px; border-radius:50%; border:2px solid #15183d; box-shadow:0 0 8px rgba(193,195,242,.6); }
    .marker-default { background:#919099; width:12px; height:12px; border-radius:50%; border:2px solid #fff; }
    .assistance .marker-user {
      background:#c1c3f2; width:24px; height:24px; border-width:4px;
      box-shadow:0 0 14px rgba(193,195,242,.9);
      animation: pulseAssist 1.5s infinite;
    }
    @keyframes pulseAssist { 0%,100%{ box-shadow:0 0 0 0 rgba(193,195,242,.85);} 50%{ box-shadow:0 0 0 14px rgba(193,195,242,0);} }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    const config = ${payload};

    var carSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#ff6b35"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>';
    var busSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4S4 2.5 4 6v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z"/></svg>';

    var gasSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M19.77 7.23l.01-.01-3.72-3.72L15 4.56l2.11 2.11c-.94.36-1.61 1.26-1.61 2.33a2.5 2.5 0 0 0 2.5 2.5c.36 0 .69-.08 1-.21v7.21c0 .55-.45 1-1 1h-1v-6c0-.55-.45-1-1-1h-8c-.55 0-1 .45-1 1v6h-1c-.55 0-1-.45-1-1v-9.5c0-.28.22-.5.5-.5.28 0 .5.22.5.5V11h11V7.5c0-.83-.67-1.5-1.5-1.5h-7C9.67 6 9 6.67 9 7.5V10H6.5c-.28 0-.5-.22-.5-.5V7.5C6 5.57 7.57 4 9.5 4h5c1.93 0 3.5 1.57 3.5 3.5V7.23zM6.5 14h11v5h-11v-5z"/></svg>';

    function createIcon(m) {
      var type = m.type || 'default';
      var label = m.label || '';

      if (type === 'fuel') {
        var fuelCls = m.highlighted ? 'marker-fuel-highlight' : 'marker-fuel';
        var fuelIconCls = m.highlighted ? 'marker-fuel-icon highlight' : 'marker-fuel-icon';
        return L.divIcon({
          className: '',
          html: '<div class="marker-fuel-wrap"><div class="' + fuelIconCls + '">' + gasSvg + '</div><div class="' + fuelCls + '">' + (label || '₱') + '</div></div>',
          iconSize: [56, 54],
          iconAnchor: [28, 48],
        });
      }
      if (type === 'driver') {
        var driverHtml = label
          ? '<div class="marker-driver-wrap"><div class="marker-driver-label">' + label + '</div><div class="marker-driver">' + carSvg + '</div></div>'
          : '<div class="marker-driver">' + carSvg + '</div>';
        return L.divIcon({
          className: '',
          html: driverHtml,
          iconSize: label ? [48, 48] : [28, 28],
          iconAnchor: label ? [24, 44] : [14, 14],
        });
      }
      if (type === 'fleet') {
        var fleetCls = m.color === 'delayed' ? 'marker-fleet-delayed' : 'marker-fleet';
        var fleetBg = m.color === 'delayed' ? '#ff6b35' : '#4caf50';
        return L.divIcon({
          className: '',
          html: '<div class="' + fleetCls + '" style="background:' + fleetBg + '">' + busSvg + '</div>',
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        });
      }
      if (type === 'user') {
        var userCls = config.userMarkerStyle === 'driver' ? 'marker-user-driver' : 'marker-user';
        var userHtml = label
          ? '<div class="marker-driver-wrap"><div class="marker-driver-label">' + label + '</div><div class="' + userCls + '"></div></div>'
          : '<div class="' + userCls + '"></div>';
        return L.divIcon({
          className: '',
          html: userHtml,
          iconSize: label ? [52, 50] : [18, 18],
          iconAnchor: label ? [26, 46] : [9, 9],
        });
      }
      var cls = 'marker-' + type;
      var size = type === 'pwd' ? 16 : type === 'passenger' ? 12 : type === 'destination' ? 14 : 14;
      return L.divIcon({
        className: '',
        html: '<div class="' + cls + '"></div>',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });
    }

    const map = L.map('map', {
      zoomControl: false,
      touchZoom: true,
      doubleClickZoom: true,
      scrollWheelZoom: false,
      boxZoom: false,
      minZoom: 10,
      maxZoom: 19,
    });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19
    }).addTo(map);

    if (config.assistanceMode) document.body.classList.add('assistance');

    (config.markers || []).forEach(function(m) {
      const marker = L.marker([m.lat, m.lng], { icon: createIcon(m) }).addTo(map);
      marker.on('click', function() {
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'markerPress', id: m.id }));
      });
    });

    if (config.route && config.route.length > 1) {
      const line = L.polyline(
        config.route.map(function(p) { return [p.lat, p.lng]; }),
        { color: '#ffc107', weight: 4, opacity: 0.85 }
      ).addTo(map);
      map.fitBounds(line.getBounds(), { padding: [48, 48], maxZoom: 15 });
    } else {
      map.setView([config.center.lat, config.center.lng], config.zoom);
    }

    window.leafletMap = map;
    window.mapZoomIn = function() {
      if (window.leafletMap) window.leafletMap.zoomIn();
    };
    window.mapZoomOut = function() {
      if (window.leafletMap) window.leafletMap.zoomOut();
    };
    window.mapRecenter = function(lat, lng, zoomLevel) {
      if (!window.leafletMap || typeof lat !== 'number' || typeof lng !== 'number') return;
      window.leafletMap.setView(
        [lat, lng],
        typeof zoomLevel === 'number' ? zoomLevel : window.leafletMap.getZoom()
      );
    };
    window.mapFitContent = function() {
      if (!window.leafletMap) return;
      var bounds = [];
      (config.markers || []).forEach(function(m) { bounds.push([m.lat, m.lng]); });
      (config.route || []).forEach(function(p) { bounds.push([p.lat, p.lng]); });
      if (bounds.length > 1) {
        window.leafletMap.fitBounds(bounds, { padding: [48, 48], maxZoom: 16 });
      } else if (bounds.length === 1) {
        window.leafletMap.setView(bounds[0], 15);
      }
    };

    setTimeout(function() { map.invalidateSize(); }, 100);
  </script>
</body>
</html>`;
}

export const LeafletMap = forwardRef<LeafletMapHandle, LeafletMapProps>(function LeafletMap(
  {
    center,
    zoom = 14,
    markers = [],
    route = [],
    assistanceMode = false,
    userMarkerStyle = "commuter",
    onMarkerPress,
    className = "",
  },
  ref,
) {
  const webViewRef = useRef<WebView>(null);
  const centerRef = useRef(center);
  const defaultZoomRef = useRef(zoom);
  centerRef.current = center;
  defaultZoomRef.current = zoom;

  const mapConfig = useMemo(
    () => JSON.stringify({ center, zoom, markers, route, assistanceMode, userMarkerStyle }),
    [center.lat, center.lng, zoom, markers, route, assistanceMode, userMarkerStyle],
  );

  const html = useMemo(
    () => buildMapHtml(center, zoom, markers, route, assistanceMode, userMarkerStyle),
    [mapConfig, center, zoom, markers, route, assistanceMode, userMarkerStyle],
  );

  const inject = (script: string) => {
    webViewRef.current?.injectJavaScript(`${script}; true;`);
  };

  useImperativeHandle(
    ref,
    () => ({
      zoomIn: () => inject("window.mapZoomIn && window.mapZoomIn()"),
      zoomOut: () => inject("window.mapZoomOut && window.mapZoomOut()"),
      recenter: (nextCenter, nextZoom) => {
        const c = nextCenter ?? centerRef.current;
        const z = nextZoom ?? defaultZoomRef.current;
        inject(`window.mapRecenter && window.mapRecenter(${c.lat}, ${c.lng}, ${z})`);
      },
      fitToContent: () => inject("window.mapFitContent && window.mapFitContent()"),
    }),
    [],
  );

  return (
    <View className={`overflow-hidden rounded-2xl ${className}`}>
      <WebView
        ref={webViewRef}
        key={mapConfig}
        originWhitelist={["*"]}
        source={{ html }}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
        style={{ flex: 1, backgroundColor: "#1a1c1c" }}
        onMessage={(event) => {
          try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data.type === "markerPress" && onMarkerPress) {
              onMarkerPress(data.id);
            }
          } catch {
            // ignore malformed messages
          }
        }}
      />
    </View>
  );
});
