import { ViewTransition } from 'react';
import { Outlet } from 'react-router-dom';

export default function RouteTransition() {
  return (
    <ViewTransition
      default="none"
      update="route-unblur"
    >
      <div className="route-transition-root">
        <Outlet />
      </div>
    </ViewTransition>
  );
}
