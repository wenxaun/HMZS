// @ts-ignore;
import React from 'react';

export default function App(props) {
  const {
    routesComponent
  } = props;
  if (routesComponent) {
    const RoutesComponent = routesComponent;
    return <RoutesComponent />;
  }
  return <div className="min-h-screen bg-gray-50" />;
}